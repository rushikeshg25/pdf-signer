// Package output publishes complete files without replacing existing paths.
package output

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
)

// Write creates a private temporary file in the destination directory, then
// atomically links it to the final name. The directory must be trusted and exist.
// No-replace link publication is atomic even when competing processes race.
type operations struct {
	syncFile      func(*os.File) error
	closeFile     func(*os.File) error
	link          func(string, string) error
	syncDirectory func(string) error
}

func defaults() operations {
	return operations{
		syncFile: func(f *os.File) error { return f.Sync() }, closeFile: func(f *os.File) error { return f.Close() }, link: os.Link,
		syncDirectory: func(path string) error {
			d, e := os.Open(path)
			if e != nil {
				return e
			}
			return errors.Join(d.Sync(), d.Close())
		},
	}
}

// A durability error after publication returns published=true: the complete file
// exists, but crash persistence was not confirmed. It is never deleted on retry.
func Write(path string, durable bool, write func(*os.File) error) (bool, error) {
	return writeWith(path, durable, write, defaults())
}
func writeWith(path string, durable bool, write func(*os.File) error, op operations) (published bool, err error) {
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
	if durable {
		if err = op.syncFile(f); err != nil {
			return false, fmt.Errorf("sync output: %w", err)
		}
	}
	if err = op.closeFile(f); err != nil {
		return false, fmt.Errorf("close output: %w", err)
	}
	if err = op.link(temp, path); err != nil {
		return false, fmt.Errorf("publish output without replacement: %w", err)
	}
	if err = os.Remove(temp); err != nil {
		return true, fmt.Errorf("remove temporary output: %w", err)
	}
	if durable {
		if err = op.syncDirectory(filepath.Dir(path)); err != nil {
			return true, fmt.Errorf("output published but directory durability unconfirmed: %w", err)
		}
	}
	return true, nil
}
