# Macro & Markets Lab

[All projects](README.md) · [**Change order costs**](https://dongos-ai.github.io/engineering-portfolio/#macro) · [Repository](https://github.com/dongos-ai/macro-markets-lab) · [Open in Colab](https://colab.research.google.com/github/dongos-ai/macro-markets-lab/blob/main/Macro_and_Markets_Lab.ipynb) · [December rerun](https://github.com/dongos-ai/macro-markets-lab/blob/main/docs/december-rerun.md)

A trading signal built from today’s close can first act at the next open. If the market jumps overnight, who gets that return? This [notebook](https://github.com/dongos-ai/macro-markets-lab/blob/main/Macro_and_Markets_Lab.ipynb) assigns it to the old position. The new holding receives the move from open to close, after trading costs.

## Check the fills before the backtest

From the repository root, run `python scripts/check_timing.py` with Python 3.12. The [independent ledger](https://github.com/dongos-ai/macro-markets-lab/blob/main/scripts/check_timing.py) uses exact fractions and the standard library. In the invented example, the buy signal arrives at 100, but the order fills at 150. The holding earns 10% by the close at 165. It earns a further 20% overnight before the sale at 198. The drop to 99 happens after the exit. At five basis points per order, one unit grows to 1.31868033. Add `--cost-bps 0` to remove the costs.

The [timing test](https://github.com/dongos-ai/macro-markets-lab/blob/main/tests/test_timing.py) checks every closing balance from the notebook against that ledger for all 32 ways to hold cash or shares across five opens at three fee levels.

## A small difference that disappears with costs

In the December 18, 2026 run, the strategy held SPY when its 50-day average exceeded its 200-day average. The evaluation ran from October 17, 2000 through December 17, 2026.

| At five basis points per trade | Annualized growth | Largest drawdown |
|---|---:|---:|
| Moving-average strategy | 8.6% | −33.7% |
| Buy and hold | 8.4% | −55.2% |

The crossover completed 13 round trips. At 25 basis points per trade, the annualized growth rates both rounded to 8.4%. The smaller drawdown is a historical observation. The short list of trades and sensitivity to costs limit the conclusions.

## Release dates and missing sources

The notebook aligns monthly labor and price series with estimated publication dates. It assigns the label at one month-end to the following month’s returns. The sources revise earlier observations, so the reconstruction remains approximate.

The [calendar check](https://github.com/dongos-ai/macro-markets-lab/blob/main/scripts/check_calendar.py) maps 803 weekly oil reports to their [EIA publication dates](https://www.eia.gov/petroleum/supply/weekly/archive/). Four reports came out in pairs, and the last report lacked five complete trading sessions after entry. The remaining **798** observations start from the first trading close strictly after release. The relationship between inventory surprises and XLE returns over the next five trading sessions remained inconclusive (p = 0.182).

Cell 13 records which providers responded. Cell 32 summarizes the current run. The [offline tests](https://github.com/dongos-ai/macro-markets-lab/blob/main/tests/test_notebook.py) replace the providers with deterministic inputs, simulate a complete outage after a successful run, and verify that stale results disappear. They also check delayed releases, overnight gaps and the handling of future data.
