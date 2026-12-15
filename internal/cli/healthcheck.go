package cli

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"time"
)

func runHealthcheck(ctx context.Context, args []string, diagnostic io.Writer) int {
	fs := flag.NewFlagSet("healthcheck", flag.ContinueOnError)
	fs.SetOutput(diagnostic)
	address := fs.String("url", "http://127.0.0.1:8080/healthz", "loopback demo health endpoint")
	if err := fs.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	u, err := url.Parse(*address)
	if err != nil {
		fmt.Fprintln(diagnostic, "invalid health URL")
		return 2
	}
	ip := net.ParseIP(u.Hostname())
	if fs.NArg() != 0 || u.Scheme != "http" || u.Path != "/healthz" || u.RawQuery != "" || u.Fragment != "" || u.User != nil || (u.Hostname() != "localhost" && (ip == nil || !ip.IsLoopback())) {
		fmt.Fprintln(diagnostic, "healthcheck requires an HTTP loopback /healthz URL")
		return 2
	}
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, u.String(), nil)
	if err != nil {
		fmt.Fprintln(diagnostic, "invalid health URL")
		return 2
	}
	transport := &http.Transport{}
	defer transport.CloseIdleConnections()
	client := &http.Client{Timeout: 2 * time.Second, Transport: transport, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	response, err := client.Do(request)
	if err != nil {
		fmt.Fprintln(diagnostic, "demo is unavailable")
		return 1
	}
	defer response.Body.Close()
	if response.StatusCode != 200 || !readyResponse(response.Body) {
		fmt.Fprintln(diagnostic, "demo is not ready")
		return 1
	}
	return 0
}

// Read the complete bounded response: decoding just the first JSON object would
// accept a valid prefix followed by an error or an oversized response.
func readyResponse(body io.Reader) bool {
	data, err := io.ReadAll(io.LimitReader(body, 4097))
	if err != nil || len(data) > 4096 {
		return false
	}
	var status struct {
		Status string `json:"status"`
	}
	return json.Unmarshal(data, &status) == nil && status.Status == "ok"
}
