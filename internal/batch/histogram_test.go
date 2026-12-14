package batch

import "testing"

func TestHistogramQuantilesBoundObservedValues(t *testing.T) {
	var h Histogram
	if h.Quantile(.99) != 0 {
		t.Fatal("empty histogram")
	}
	for n := 1; n <= 10000; n++ {
		h.Add(float64(n) / 10)
	}
	for _, q := range []float64{.5, .95, .99, 1} {
		want := q * 1000
		got := h.Quantile(q)
		if got < want || got > want*1.100001 {
			t.Fatalf("q=%v got=%v want bound [%v,%v]", q, got, want, want*1.1)
		}
	}
	var tiny Histogram
	tiny.Add(0)
	tiny.Add(.0001)
	if tiny.Quantile(.5) != .001 {
		t.Fatal("sub-microsecond samples must round up")
	}
	var merged Histogram
	merged.Merge(&h)
	merged.Merge(&h)
	if merged.count != 2*h.count || merged.Quantile(.95) != h.Quantile(.95) {
		t.Fatal("merge changed distribution")
	}
}
