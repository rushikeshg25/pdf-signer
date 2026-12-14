package signing

import (
	"bytes"
	"errors"
	"fmt"
	pdflib "github.com/digitorus/pdf"
	pdf "github.com/digitorus/pdfsign"
	"io"
)

const DefaultMaxBytes int64 = 64 << 20

// Open checks our deliberately narrow input contract without modifying the file.
// It does not sandbox the parser; callers must use trusted local inputs.
func Open(input io.ReaderAt, size, maxBytes int64) (doc *pdf.Document, err error) {
	defer func() {
		if recover() != nil {
			doc = nil
			err = errors.New("PDF parser failed on unsupported input")
		}
	}()
	if maxBytes <= 0 || size <= 0 || size > maxBytes {
		return nil, errors.New("input is empty or exceeds the byte limit")
	}
	var header [5]byte
	if _, err = input.ReadAt(header[:], 0); err != nil || string(header[:]) != "%PDF-" {
		return nil, errors.New("missing PDF header")
	}
	tailSize := min(size, int64(1024))
	tail := make([]byte, tailSize)
	if _, err = input.ReadAt(tail, size-tailSize); err != nil {
		return nil, err
	}
	if !bytes.HasSuffix(bytes.TrimSpace(tail), []byte("%%EOF")) {
		return nil, errors.New("missing terminal PDF EOF marker")
	}
	doc, err = pdf.Open(input, size)
	if err != nil {
		return nil, fmt.Errorf("open PDF: %w", err)
	}
	r := doc.Reader()
	if r.IsEncrypted() || !r.Trailer().Key("Encrypt").IsNull() {
		return nil, errors.New("encrypted PDFs are unsupported")
	}
	root := r.Trailer().Key("Root")
	if root.Err() != nil || root.Key("Type").Name() != "Catalog" {
		return nil, errors.New("invalid PDF catalog")
	}
	if root.Key("Perms").Err() != nil || !root.Key("Perms").IsNull() {
		return nil, errors.New("PDF certification restrictions are unsupported")
	}
	form := root.Key("AcroForm")
	if form.Err() != nil || (!form.IsNull() && form.Kind() != pdflib.Dict) {
		return nil, errors.New("invalid form dictionary")
	}
	if form.Key("XFA").Err() != nil || !form.Key("XFA").IsNull() {
		return nil, errors.New("XFA forms are unsupported")
	}
	sigFlags := form.Key("SigFlags")
	if sigFlags.Err() != nil || (!sigFlags.IsNull() && sigFlags.Kind() != pdflib.Integer) || sigFlags.Int64() != 0 {
		return nil, errors.New("existing signature structures are unsupported")
	}
	fields := form.Key("Fields")
	if fields.Err() != nil || (!fields.IsNull() && fields.Kind() != pdflib.Array) {
		return nil, errors.New("invalid form fields")
	}
	remaining := 10000
	var walk func(pdflib.Value, int) error
	walk = func(v pdflib.Value, depth int) error {
		remaining--
		if remaining < 0 || depth > 64 {
			return errors.New("form field nesting or count exceeds limit")
		}
		if v.Err() != nil || v.Kind() != pdflib.Dict {
			return errors.New("invalid form field")
		}
		fieldType := v.Key("FT")
		if fieldType.Err() != nil || (!fieldType.IsNull() && fieldType.Kind() != pdflib.Name) {
			return errors.New("invalid form field type")
		}
		if fieldType.Name() == "Sig" || v.Key("Lock").Err() != nil || !v.Key("Lock").IsNull() || v.Key("SV").Err() != nil || !v.Key("SV").IsNull() {
			return errors.New("signature fields or restrictions are unsupported")
		}
		kids := v.Key("Kids")
		if kids.Err() != nil || (!kids.IsNull() && kids.Kind() != pdflib.Array) {
			return errors.New("invalid form children")
		}
		for j := 0; j < kids.Len(); j++ {
			if err := walk(kids.Index(j), depth+1); err != nil {
				return err
			}
		}
		return nil
	}
	for i := 0; i < fields.Len(); i++ {
		if err = walk(fields.Index(i), 0); err != nil {
			return nil, err
		}
	}
	if r.NumPage() < 1 {
		return nil, errors.New("PDF has no pages")
	}
	return doc, nil
}
