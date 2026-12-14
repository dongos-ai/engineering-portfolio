# VolatilityLab

[All projects](README.md) · [Repository](https://github.com/dongos-ai/volatilitylab) · [Sample report](https://github.com/dongos-ai/volatilitylab/blob/main/docs/synthetic-report.md) · [Dashboard setup](https://github.com/dongos-ai/volatilitylab#quick-start)

How well does a forecast perform against a simple alternative, and how often does its uncertainty interval contain the outcome? VolatilityLab answers both questions using one [Python pipeline](https://github.com/dongos-ai/volatilitylab/blob/main/src/pipeline.py) for the command line and a React dashboard.

![The dashboard compares recent simulated volatility with a forecast range](https://raw.githubusercontent.com/dongos-ai/volatilitylab/main/docs/volatility-landscape.png)

*The dashboard uses simulated prices here. The fixed example below covers a separate window.*

## A comparison you can reproduce

Follow the [offline CLI example](https://github.com/dongos-ai/volatilitylab#offline-cli-quick-check) to generate 2,608 simulated sessions. The model uses trailing measures of volatility over different horizons. At each refit, the training data exclude targets that would still be unknown. Both baselines use the same evaluation dates.

The holdout includes **463 overlapping 20-session forecasts**, about 23 non-overlapping windows. Lower QLIKE means smaller forecast loss on the variance scale.

| Forecast method | Mean QLIKE |
|---|---:|
| HAR-style ridge regression | 0.2154 |
| Trailing 20-session volatility | 0.3825 |
| Exponentially weighted average | 0.2946 |

The model improved on trailing volatility in this simulation. The comparison with the exponentially weighted baseline remained inconclusive (p = 0.058). The nominal 80% interval covered **75.2%** of outcomes. These figures describe simulated data only.

## A test for future information

The [end-to-end test](https://github.com/dongos-ai/volatilitylab/blob/main/tests/test_pipeline_leakage_e2e.py) runs the same history twice, appending later dates the second time. Past regime probabilities must match exactly. A one-row prediction could previously round differently from a matrix calculation. The [scoring loop](https://github.com/dongos-ai/volatilitylab/blob/main/src/regimes/gmm.py) now uses consistent batch sizes and discards padding before returning results. The padding never enters a fit.

[Methodology](https://github.com/dongos-ai/volatilitylab/blob/main/docs/methodology.md) · [Model card](https://github.com/dongos-ai/volatilitylab/blob/main/docs/model_card.md) · [Frontend code](https://github.com/dongos-ai/volatilitylab/tree/main/web/src)
