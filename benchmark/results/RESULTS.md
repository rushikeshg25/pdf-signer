# Measured results

Generated from `runs.jsonl`; median/min/max are across trials, not confidence intervals.

| Run | Corpus | Engine | Workers | Trials | Median docs/s | Range | Median trial p95 ms | Peak summed RSS MiB | Verified slots |
|---|---|---|---:|---:|---:|---|---:|---:|---:|
| confirm | small | go-pdfsign | 8 | 3 | 1642.71 | 1606.38–1798.94 | 7.94 | 66.5 | 192 |
| confirm | small | openpdf | 4 | 3 | 1584.99 | 1368.19–1729.11 | 3.76 | 449.7 | 96 |
| confirm | small | pdfbox | 4 | 3 | 1404.75 | 1378.25–1602.53 | 3.58 | 361.0 | 96 |
| confirm | small | pyhanko | 8 | 3 | 104.92 | 100.88–108.50 | 169.49 | 564.1 | 192 |
| endurance | small | go-pdfsign | 8 | 1 | 1337.57 | 1337.57–1337.57 | 11.30 | 128.2 | 64 |
| matrix | image | go-pdfsign | 4 | 3 | 78.83 | 35.12–83.03 | 161.84 | 175.0 | 48 |
| matrix | image | openpdf | 4 | 3 | 46.65 | 38.01–92.32 | 238.88 | 558.9 | 48 |
| matrix | image | pdfbox | 4 | 3 | 62.20 | 35.97–72.03 | 171.10 | 500.2 | 48 |
| matrix | image | pyhanko | 4 | 3 | 53.48 | 53.17–66.15 | 140.96 | 326.6 | 48 |
| matrix | large | go-pdfsign | 4 | 3 | 54.35 | 24.25–92.87 | 210.52 | 117.5 | 48 |
| matrix | large | openpdf | 4 | 3 | 62.29 | 61.89–151.51 | 175.82 | 1036.6 | 48 |
| matrix | large | pdfbox | 4 | 3 | 70.89 | 57.50–91.29 | 181.57 | 483.5 | 48 |
| matrix | large | pyhanko | 4 | 3 | 61.09 | 20.91–67.45 | 84.09 | 340.9 | 48 |
| matrix | small | go-pdfsign | 1 | 3 | 624.10 | 580.13–625.87 | 2.74 | 15.4 | 24 |
| matrix | small | go-pdfsign | 2 | 3 | 878.40 | 791.18–936.50 | 3.30 | 20.7 | 48 |
| matrix | small | go-pdfsign | 4 | 3 | 1236.50 | 977.99–1334.38 | 4.79 | 24.1 | 96 |
| matrix | small | go-pdfsign | 8 | 3 | 1779.56 | 1095.18–1877.74 | 6.75 | 43.5 | 192 |
| matrix | small | openpdf | 1 | 3 | 685.74 | 657.91–715.11 | 1.59 | 308.9 | 24 |
| matrix | small | openpdf | 2 | 3 | 872.49 | 292.81–1135.60 | 2.09 | 332.2 | 48 |
| matrix | small | openpdf | 4 | 3 | 1242.95 | 1088.45–1845.34 | 6.56 | 418.4 | 96 |
| matrix | small | openpdf | 8 | 3 | 876.13 | 458.58–1018.55 | 46.69 | 460.1 | 192 |
| matrix | small | pdfbox | 1 | 3 | 463.57 | 148.04–493.35 | 2.35 | 219.9 | 24 |
| matrix | small | pdfbox | 2 | 3 | 965.56 | 902.16–980.47 | 2.32 | 267.8 | 48 |
| matrix | small | pdfbox | 4 | 3 | 1586.71 | 1422.39–1600.55 | 3.06 | 330.0 | 96 |
| matrix | small | pdfbox | 8 | 3 | 1449.56 | 1337.84–1842.07 | 9.33 | 354.6 | 192 |
| matrix | small | pyhanko | 1 | 3 | 21.94 | 7.78–22.89 | 49.01 | 127.0 | 24 |
| matrix | small | pyhanko | 2 | 3 | 44.81 | 42.45–45.22 | 47.65 | 188.4 | 48 |
| matrix | small | pyhanko | 4 | 3 | 77.27 | 74.89–78.43 | 56.31 | 310.5 | 96 |
| matrix | small | pyhanko | 8 | 3 | 94.93 | 27.38–104.40 | 188.58 | 553.2 | 192 |

RSS is sampled every 200 ms over startup, warm-up, and measurement; Python sums parent and worker RSS and double-counts shared pages.
Latency is per-operation service time, excluding queue waiting. Writes reach the OS page cache, not an fsync durability boundary.
Each run validates final worker/fixture slots after timing. Overwritten intermediate outputs are not independently validated.
