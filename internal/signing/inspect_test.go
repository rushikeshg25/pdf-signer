package signing

import (
	"bytes"
	"context"
	"encoding/asn1"
	"encoding/hex"
	"errors"
	"fmt"
	"github.com/rushikeshg25/pdf-signer/internal/identity"
	"strings"
	"testing"
	"time"

	pdf "github.com/digitorus/pdfsign"
	"github.com/digitorus/pkcs7"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
)

// inspectionPDF signs a synthetic field dictionary without relying on the
// production writer's field layout or optional signature flags.
func inspectionPDF(t testing.TB, flags, fields string, padding int) []byte {
	t.Helper()
	key, cert := testutil.Identity(t, nil)
	id, err := identity.Load(key, cert, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	reservation := strings.Repeat("0", 16384)
	br := "[0000000000 0000000000 0000000000 0000000000]"
	value := "/V << /Type /Sig /Filter /Adobe.PPKLite /SubFilter /adbe.pkcs7.detached /ByteRange " + br + " /Contents <" + reservation + "> >>"
	fields = strings.ReplaceAll(fields, "SIGNATURE", value)
	data := testutil.PDF("/AcroForm << "+flags+" /Fields ["+fields+"] >>", "")
	data = append(data, []byte("\n%"+strings.Repeat("x", padding)+"\n")...)
	start := bytes.Index(data, []byte("<"+reservation+">"))
	end := start + len(reservation) + 2
	if start < 0 {
		t.Fatal("missing signature reservation")
	}
	ranges := fmt.Sprintf("[%010d %010d %010d %010d]", 0, start, end, len(data)-end)
	data = bytes.Replace(data, []byte(br), []byte(ranges), 1)
	content := append(bytes.Clone(data[:start]), data[end:]...)
	cms, err := pkcs7.NewSignedData(content)
	if err != nil {
		t.Fatal(err)
	}
	cms.SetDigestAlgorithm(pkcs7.OIDDigestAlgorithmSHA256)
	if err = cms.AddSigner(id.Certificate, id.Key, pkcs7.SignerInfoConfig{}); err != nil {
		t.Fatal(err)
	}
	cms.Detach()
	der, err := cms.Finish()
	if err != nil {
		t.Fatal(err)
	}
	if hex.EncodedLen(len(der)) > len(reservation) {
		t.Fatal("signature reservation too small")
	}
	hex.Encode(data[start+1:], der)
	return data
}

func TestInspectFieldDiscovery(t *testing.T) {
	for _, tc := range []struct{ name, flags, fields, want string }{
		{"no flags", "", "<< /FT /Sig SIGNATURE >>", "valid"},
		{"nested inherited type", "", "<< /FT /Sig /Kids [<< SIGNATURE >>] >>", "valid"},
		{"child widgets", "", "<< /FT /Sig SIGNATURE /Kids [<< /Subtype /Widget /Rect [0 0 0 0] >>] >>", "valid"},
		{"mixed incomplete field", "/SigFlags 3", "<< /FT /Sig SIGNATURE >> << /FT /Sig /V << /Contents <> >> >>", "unsupported"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			data := inspectionPDF(t, tc.flags, tc.fields, 0)
			got, err := Inspect(bytes.NewReader(data), int64(len(data)))
			if err != nil || got.Status != tc.want {
				t.Fatalf("status=%s error=%v", got.Status, err)
			}
		})
	}
	for _, flags := range []string{"", "/SigFlags 3"} {
		data := testutil.PDF("/AcroForm << "+flags+" /Fields [<< /FT /Sig /T (Empty) >>] >>", "")
		got, err := Inspect(bytes.NewReader(data), int64(len(data)))
		if err != nil || got.Status != "unsigned" {
			t.Fatalf("empty field: %+v %v", got, err)
		}
	}
}

func TestInspectRejectsUnsafeFieldTrees(t *testing.T) {
	for _, catalog := range []string{
		"/FT /Sig /Kids [1 0 R] /AcroForm << /Fields [1 0 R] >>",
		"/AcroForm << /Fields [" + strings.Repeat("<< /FT /Tx >> ", 4097) + "] >>",
		"/AcroForm << /Fields [" + strings.Repeat("<< /Kids [", 66) + "<< /FT /Sig >>" + strings.Repeat("] >>", 66) + "] >>",
		"/AcroForm << /Fields [<< /FT /Sig /V (broken) >>] >>",
	} {
		data := testutil.PDF(catalog, "")
		if got, err := Inspect(bytes.NewReader(data), int64(len(data))); err == nil {
			t.Fatalf("unsafe fields accepted: %+v", got)
		}
	}
}

type cancelInspectionReader struct {
	data   *bytes.Reader
	cancel context.CancelFunc
	reads  int
}

func (r *cancelInspectionReader) ReadAt(p []byte, off int64) (int, error) {
	r.reads++
	if r.reads == 2 {
		r.cancel()
	}
	return r.data.ReadAt(p, off)
}
func TestInspectCancellation(t *testing.T) {
	data := inspectionPDF(t, "", "<< /FT /Sig SIGNATURE >>", 0)
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	reader := &cancelInspectionReader{data: bytes.NewReader(data), cancel: cancel}
	if _, err := InspectContext(ctx, reader, int64(len(data))); !errors.Is(err, context.Canceled) || reader.reads != 0 {
		t.Fatalf("pre-cancelled inspection: %v, reads=%d", err, reader.reads)
	}
	ctx, cancel = context.WithCancel(context.Background())
	defer cancel()
	reader = &cancelInspectionReader{data: bytes.NewReader(data), cancel: cancel}
	if result, err := InspectContext(ctx, reader, int64(len(data))); !errors.Is(err, context.Canceled) || len(result.Signatures) != 0 {
		t.Fatalf("cancelled read returned partial success: %+v %v", result, err)
	}
}

func BenchmarkInspectLarge(b *testing.B) {
	data := inspectionPDF(b, "", "<< /FT /Sig SIGNATURE >>", 4<<20)
	reader := bytes.NewReader(data)
	b.SetBytes(int64(len(data)))
	b.ReportAllocs()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		result, err := Inspect(reader, int64(len(data)))
		if err != nil || result.Status != "valid" {
			b.Fatalf("inspection: %s %v", result.Status, err)
		}
	}
}

func TestInspectCertificateDatesAreSeparateFromIntegrity(t *testing.T) {
	data := inspectionPDF(t, "", "<< /FT /Sig SIGNATURE >>", 0)
	reader := bytes.NewReader(data)
	doc, err := pdf.Open(reader, int64(len(data)))
	if err != nil {
		t.Fatal(err)
	}
	signatures, err := inspectionSignatures(context.Background(), doc, reader)
	if err != nil || len(signatures) != 1 {
		t.Fatalf("signatures: %v", err)
	}
	now := time.Now()
	for _, tc := range []struct {
		now  time.Time
		want string
	}{
		{now, "within_dates"}, {now.Add(2 * time.Hour), "expired"}, {now.Add(-2 * time.Hour), "not_yet_valid"},
	} {
		got := inspectSignature(reader, int64(len(data)), signatures[0], tc.now)
		if got.Status != "valid" || got.CertificateValidity != tc.want || got.ValidFrom == nil || got.Expires == nil || !got.ValidFrom.Before(*got.Expires) {
			t.Fatalf("date result: %+v", got)
		}
	}
}

func TestInspectRejectsSignatureContainerTampering(t *testing.T) {
	data := inspectionPDF(t, "", "<< /FT /Sig SIGNATURE >>", 0)
	reader := bytes.NewReader(data)
	doc, err := pdf.Open(reader, int64(len(data)))
	if err != nil {
		t.Fatal(err)
	}
	signatures, err := inspectionSignatures(context.Background(), doc, reader)
	if err != nil || len(signatures) != 1 {
		t.Fatal(err)
	}
	sig := signatures[0]
	var envelope asn1.RawValue
	padding, err := asn1.Unmarshal(sig.Contents(), &envelope)
	if err != nil || len(padding) == 0 {
		t.Fatalf("fixture container: %v", err)
	}
	start := int(sig.ByteRange()[1]) + 1
	for _, position := range []int{start + hex.EncodedLen(len(envelope.FullBytes)), start + hex.EncodedLen(len(envelope.FullBytes)) - 1} {
		changed := bytes.Clone(data)
		if changed[position] == '1' {
			changed[position] = '2'
		} else {
			changed[position] = '1'
		}
		got, err := Inspect(bytes.NewReader(changed), int64(len(changed)))
		if err != nil || got.Status != "invalid" {
			t.Fatalf("container tampering accepted: %+v %v", got, err)
		}
	}
}

func TestInspectSignatureCountLimit(t *testing.T) {
	data := testutil.PDF("/AcroForm << /Fields ["+strings.Repeat("<< /FT /Sig /V << /Contents <> >> >> ", 33)+"] >>", "")
	if got, err := Inspect(bytes.NewReader(data), int64(len(data))); err == nil || !strings.Contains(err.Error(), "32 signatures") {
		t.Fatalf("count bound: %+v %v", got, err)
	}
}

func TestInspectRejectsHiddenChildFields(t *testing.T) {
	data := inspectionPDF(t, "", "<< /FT /Sig SIGNATURE /Kids [<< /T (Hidden) /V << /Contents <> >> >>] >>", 0)
	got, err := Inspect(bytes.NewReader(data), int64(len(data)))
	if err == nil {
		t.Fatalf("nested field was silently ignored: %+v", got)
	}
}
