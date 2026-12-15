package signing

import (
	"context"
	"errors"
	"io"

	pdflib "github.com/digitorus/pdf"
	pdf "github.com/digitorus/pdfsign"
)

// inspectionSignatures reads fields independently of the optional /SigFlags.
// Unlike the upstream iterator, it includes incomplete, nonempty signature values
// so one damaged field cannot disappear beside another valid signature.
func inspectionSignatures(ctx context.Context, doc *pdf.Document, file io.ReaderAt) ([]*pdf.Signature, error) {
	var result []*pdf.Signature
	visited := make(map[pdflib.Ptr]bool)
	nodes := 0
	var walk func(pdflib.Value, string, pdflib.Value, int) error
	walk = func(fields pdflib.Value, inheritedType string, inheritedValue pdflib.Value, depth int) error {
		if fields.IsNull() {
			return nil
		}
		if fields.Kind() != pdflib.Array || depth > 64 {
			return errors.New("invalid or overly nested PDF field tree")
		}
		if err := ctx.Err(); err != nil {
			return err
		}
		for i := 0; i < fields.Len(); i++ {
			nodes++
			if nodes > 4096 {
				return errors.New("PDF field tree exceeds 4096 entries")
			}
			field := fields.Index(i)
			if field.Kind() != pdflib.Dict {
				return errors.New("invalid PDF form field")
			}
			// Direct dictionaries carry their container's pointer. Only indirect
			// references can form a cycle or alias another node in this walk.
			ptr := field.GetPtr()
			if ptr.GetID() != 0 && ptr != fields.GetPtr() {
				if visited[ptr] {
					return errors.New("repeated or cyclic PDF form field")
				}
				visited[ptr] = true
			}
			typ, value := field.Key("FT").Name(), field.Key("V")
			if typ == "" {
				typ = inheritedType
			}
			if value.IsNull() {
				value = inheritedValue
			}
			if typ == "Sig" && !value.IsNull() {
				if value.Kind() != pdflib.Dict {
					return errors.New("invalid PDF signature value")
				}
				if len(result) >= 32 {
					return errors.New("at most 32 signatures can be checked")
				}
				result = append(result, &pdf.Signature{Obj: value, File: file})
				continue // Child widgets inherit this same signature.
			}
			if err := walk(field.Key("Kids"), typ, value, depth+1); err != nil {
				return err
			}
		}
		return nil
	}
	err := walk(doc.Reader().Trailer().Key("Root").Key("AcroForm").Key("Fields"), "", pdflib.Value{}, 0)
	return result, err
}
