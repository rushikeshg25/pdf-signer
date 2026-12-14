package batch

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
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

func NewManifest(r io.Reader) *Manifest {
	s := bufio.NewScanner(r)
	s.Buffer(make([]byte, 4096), 64<<10)
	return &Manifest{scanner: s}
}

// Next accepts one strict JSON object per nonempty line, bounded to 64 KiB.
func (m *Manifest) Next() (Job, error) {
	for m.scanner.Scan() {
		m.line++
		line := strings.TrimSpace(m.scanner.Text())
		if line == "" {
			continue
		}
		var j Job
		d := json.NewDecoder(strings.NewReader(line))
		d.DisallowUnknownFields()
		if err := d.Decode(&j); err != nil {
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
