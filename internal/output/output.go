// Package output publishes complete files without replacing existing paths.
package output

import (
	"fmt"
	"os"
	"path/filepath"
)

// Write creates a private temporary file in the destination directory, then
// atomically links it to the final name. The directory must be trusted and exist.
// No-replace link publication is atomic even when competing processes race.
func Write(path string, write func(*os.File) error) (published bool, err error) {
	if _, e := os.Lstat(path); e == nil {
		return false, fmt.Errorf("destination already exists: %w", os.ErrExist)
	} else if !os.IsNotExist(e) {
		return false, e
	}
	f, err := os.CreateTemp(filepath.Dir(path), ".pdf-signer-*")
	if err != nil {
		return false, err
	}
	temp := f.Name()
	defer func() {
		_ = f.Close()
		if e := os.Remove(temp); e != nil && !os.IsNotExist(e) && err == nil {
			err = fmt.Errorf("remove temporary file: %w", e)
		}
	}()
	if err = write(f); err != nil {
		return false, err
	}
	if err = f.Close(); err != nil {
		return false, fmt.Errorf("close output: %w", err)
	}
	if err = os.Link(temp, path); err != nil {
		return false, fmt.Errorf("publish output without replacement: %w", err)
	}
	return true, nil
}
