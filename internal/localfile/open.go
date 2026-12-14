// Package localfile opens regular local files without blocking on named pipes.
// Linux and macOS are the supported targets; parent directories must be trusted.
package localfile

import (
	"errors"
	"os"
	"syscall"
)

func Open(path string) (*os.File, os.FileInfo, error) {
	f, err := os.OpenFile(path, os.O_RDONLY|syscall.O_NONBLOCK, 0)
	if err != nil {
		return nil, nil, err
	}
	st, err := f.Stat()
	if err == nil && !st.Mode().IsRegular() {
		err = errors.New("input must be a regular file")
	}
	if err != nil {
		return nil, nil, errors.Join(err, f.Close())
	}
	return f, st, nil
}
