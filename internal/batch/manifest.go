package batch

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
	"unicode/utf8"
)

type Job struct {
	Input  string `json:"input"`
	Output string `json:"output"`
	Line   int    `json:"-"`
}
type Manifest struct {
	scanner *bufio.Scanner
	line    int
}

const MaxLineBytes = 64 << 10

func NewManifest(r io.Reader) *Manifest {
	s := bufio.NewScanner(r)
	// Reserve space for the payload plus either LF or CRLF.
	s.Buffer(make([]byte, 4096), MaxLineBytes+2)
	return &Manifest{scanner: s}
}

// Next accepts one strict JSON object per nonempty line, bounded to 64 KiB.
func (m *Manifest) Next() (Job, error) {
	for m.scanner.Scan() {
		m.line++
		if len(m.scanner.Bytes()) > MaxLineBytes {
			return Job{}, fmt.Errorf("manifest line %d: exceeds 64 KiB", m.line)
		}
		if !utf8.Valid(m.scanner.Bytes()) {
			return Job{}, fmt.Errorf("manifest line %d: invalid UTF-8", m.line)
		}
		line := strings.TrimSpace(m.scanner.Text())
		if line == "" {
			continue
		}
		var j Job
		d := json.NewDecoder(strings.NewReader(line))
		if err := decodeJob(d, &j); err != nil {
			return j, fmt.Errorf("manifest line %d: invalid job object", m.line)
		}
		var extra any
		if d.Decode(&extra) != io.EOF {
			return j, fmt.Errorf("manifest line %d: trailing data", m.line)
		}
		if j.Input == "" || j.Output == "" || strings.ContainsRune(j.Input, 0) || strings.ContainsRune(j.Output, 0) {
			return j, fmt.Errorf("manifest line %d: input and output paths are required", m.line)
		}
		j.Line = m.line
		return j, nil
	}
	if err := m.scanner.Err(); err != nil {
		return Job{}, errors.New("manifest read failed or line exceeds 64 KiB")
	}
	return Job{}, io.EOF
}

func decodeJob(d *json.Decoder, j *Job) error {
	token, err := d.Token()
	if err != nil || token != json.Delim('{') {
		return errors.New("expected object")
	}
	seen := map[string]bool{}
	for d.More() {
		token, err = d.Token()
		if err != nil {
			return err
		}
		key, ok := token.(string)
		if !ok || seen[key] {
			return errors.New("duplicate or invalid key")
		}
		seen[key] = true
		switch key {
		case "input":
			err = d.Decode(&j.Input)
		case "output":
			err = d.Decode(&j.Output)
		default:
			return errors.New("unknown key")
		}
		if err != nil {
			return err
		}
	}
	_, err = d.Token()
	return err
}
