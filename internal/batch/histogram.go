package batch

import "math"

// Histogram stores 512 counters, independent of job count. Positive samples use
// logarithmic microsecond buckets, with at most 10% relative bucket width.
// Quantiles are bucket upper bounds, not interpolated exact observations.
type Histogram struct {
	buckets [512]uint64
	count   uint64
}

// Merge combines worker-local counters without retaining individual samples.
func (h *Histogram) Merge(other *Histogram) {
	for i, n := range other.buckets {
		h.buckets[i] += n
	}
	h.count += other.count
}

func (h *Histogram) Add(milliseconds float64) {
	i := 0
	if milliseconds > 0.001 {
		i = int(math.Ceil(math.Log(milliseconds*1000) / math.Log(1.1)))
	}
	i = max(0, min(i, len(h.buckets)-1))
	h.buckets[i]++
	h.count++
}
func (h *Histogram) Quantile(q float64) float64 {
	if h.count == 0 {
		return 0
	}
	want := uint64(math.Ceil(float64(h.count) * max(0, min(1, q))))
	if want == 0 {
		want = 1
	}
	var sum uint64
	for i, n := range h.buckets {
		sum += n
		if sum >= want {
			return math.Pow(1.1, float64(i)) / 1000
		}
	}
	return 0
}
