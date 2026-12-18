# Kraken BTC/USD Replay

[All projects](README.md) · [**Drop a message**](https://dongos-ai.github.io/engineering-portfolio/#kraken) · [Repository](https://github.com/dongos-ai/kraken-replay) · [Download the offline demos](https://github.com/dongos-ai/kraken-replay/archive/refs/heads/main.zip)

A recorded market feed can look plausible after one lost message. This Python replay engine checks the order book before it publishes the next frame.

## What happens if each update goes missing once?

The [experiment](https://github.com/dongos-ai/kraken-replay/blob/main/kraken_replay/omissions.py) takes a copy of the clean engine immediately before each update. It feeds the following update into that copy and compares it with the clean result. Because price levels are immutable, a shallow copy can share them. The experiment keeps a constant number of books in memory and avoids replaying the entire prefix for every omission.

| Next update across four recordings | Trials |
|---|---:|
| Checksum failed and publication stopped | 12,743 |
| Checksum passed and the book matched | 1,972 |
| Checksum passed with a deeper discrepancy | **11,778** |
| Total | **26,493** |

Reproduce the [per-recording counts](https://github.com/dongos-ai/kraken-replay/blob/main/results/omissions.json) with `python scripts/check_omissions.py`. The last update in each recording has no successor to score. The trials inject one fault each, so the counts describe checksum coverage in these captures. The live frequency of missing messages is unknown.

## Explore a recorded session

Extract the [demo ZIP](https://github.com/dongos-ai/kraken-replay/archive/refs/heads/main.zip), open `Forecast.html` and go to frame **2497**. The best bid and ask are ten cents apart. Select **Reveal outcome at +1s** to see the spread widen to a dollar. Switch models to compare forecasts for that same observation.

![The forecast viewer shows the verified order book and a spread widening at frame 2497](https://raw.githubusercontent.com/dongos-ai/kraken-replay/main/docs/forecast.png)

## When the book falls out of sync

The [replay engine](https://github.com/dongos-ai/kraken-replay/blob/main/kraken_replay/core.py) keeps exact decimal values, applies updates in order and compares the result with the exchange checksum. Two passes over one recorded excerpt yielded the same [trace across 4,853 frames](https://github.com/dongos-ai/kraken-replay/blob/main/results/determinism.json).

The [fault drill](https://github.com/dongos-ai/kraken-replay/blob/main/results/fault-drill.json) drops a message that changes the best ask size. The next checksum fails. The engine withholds the remaining **4,847 updates** until it gets a new snapshot. All **296 frames** after recovery agree with a clean replay. The recovery snapshot came from a separate session, so this tests resynchronization without assuming the missing data can be reconstructed.

## The checksum can pass with a wrong price

Run `python scripts/check_replay.py` with Python 3.10+ in the repository root. It checks the saved trace and two omissions using only the standard library.

Drop [record 2](https://github.com/dongos-ai/kraken-replay/blob/main/results/deep-update.json) instead. At record 3, bid 26 shows $78,027.20 instead of $78,026.80. Both books pass the checksum because it covers just ten levels per side. They agree again at record 4. The [drill](https://github.com/dongos-ai/kraken-replay/blob/main/kraken_replay/drill.py) can compare against the original capture. A live consumer would have only one book. Numbering each saved record provides a separate check for a missing row inside a local recording.

## What changed the runtime

The original implementation compared every price level after every update. Tracking only touched levels and levels pushed out of the retained depth reduced that work. Both implementations must agree on the state and changes.

| Local Windows benchmark | Median verified updates/s | p99 per accepted update |
|---|---:|---:|
| Full comparison | 27,204 and 23,989 | 80.3 and 89.3 µs |
| Incremental comparison | 32,665 and 33,650 | 60.7 and 57.6 µs |

[First measurements](https://github.com/dongos-ai/kraken-replay/blob/main/results/benchmark-final.json) · [Reversed order](https://github.com/dongos-ai/kraken-replay/blob/main/results/benchmark-order-check.json) · [Benchmark method](https://github.com/dongos-ai/kraken-replay#profiling-and-benchmarking)

Each pair comes from two processes on one machine. The p99 timer covers the update handler. Network time, rendering and model inference are outside it.

## Why the forecast result is tentative

The [held-out study](https://github.com/dongos-ai/kraken-replay/blob/main/results/market-research.json) recorded 113 widening labels in 21,290 overlapping examples across three dates. All 113 came from one date. Boosted trees had the lowest event-weighted Brier score. With at least one second between predictions, just **one of 282 windows** widened and the historical frequency baseline scored best. The ranking depends on the sampling rule.
