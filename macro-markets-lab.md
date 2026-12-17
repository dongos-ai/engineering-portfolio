# Macro & Markets Lab

[All projects](README.md) · [Repository](https://github.com/dongos-ai/macro-markets-lab) · [Open in Colab](https://colab.research.google.com/github/dongos-ai/macro-markets-lab/blob/main/Macro_and_Markets_Lab.ipynb) · [Sample run](https://github.com/dongos-ai/macro-markets-lab/blob/main/docs/sample-run.md)

A trading signal built from today’s close can first act at the next open. If the market jumps overnight, who gets that return? This [notebook](https://github.com/dongos-ai/macro-markets-lab/blob/main/Macro_and_Markets_Lab.ipynb) assigns it to the old position. The new holding receives the move from open to close, after trading costs.

## Check the fills before the backtest

Run [Cell 15](https://github.com/dongos-ai/macro-markets-lab#try-the-execution-rule) alone in a fresh pandas kernel. In the invented example, the buy signal arrives at 100, but the order fills at 150. The holding earns 10% by the close at 165. It earns a further 20% overnight before the sale at 198. The drop to 99 happens after the exit. At five basis points per order, one unit grows to 1.318680. Try `timing_example(0)` to remove the costs.

## A small difference that disappears with costs

In the December 14, 2026 run, the strategy held SPY when its 50-day average exceeded its 200-day average. The evaluation ran from October 17, 2000 through December 11, 2026.

| At five basis points per trade | Annualized growth | Largest drawdown |
|---|---:|---:|
| Moving-average strategy | 8.5% | −33.7% |
| Buy and hold | 8.3% | −55.2% |

The crossover completed 13 round trips. At 25 basis points per trade, the annualized growth rates both rounded to 8.3%. The smaller drawdown is a historical observation. The short list of trades and sensitivity to costs limit the conclusions.

## Release dates and missing sources

The notebook aligns monthly labor and price series with estimated publication dates. It assigns the label at one month-end to the following month’s returns. The sources revise earlier observations, so the reconstruction remains approximate.

For weekly oil inventories, the predictive window starts on the first trading day after the estimated release. Across **1,405 reports**, the relationship with the following week’s XLE return remained inconclusive (p = 0.258).

Cell 13 records which providers responded. Cell 32 summarizes the current run. The [offline tests](https://github.com/dongos-ai/macro-markets-lab/blob/main/tests/test_notebook.py) replace the providers with deterministic inputs, simulate a complete outage after a successful run, and verify that stale results disappear. They also check delayed releases, overnight gaps and the handling of future data.
