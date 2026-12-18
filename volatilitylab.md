# VolatilityLab

[All projects](README.md) · [**Change the forecast horizon**](https://dongos-ai.github.io/engineering-portfolio/#volatility) · [Repository](https://github.com/dongos-ai/volatilitylab) · [Five-page study](https://github.com/dongos-ai/volatilitylab/blob/main/docs/industry-study.pdf) · [Dashboard setup](https://github.com/dongos-ai/volatilitylab#quick-start)

**Would a forecast for one industry improve if it could see the other nine?** A Python pipeline compares nine models on the same dates across ten US industries. A FastAPI service and React dashboard expose the forecasts, errors and uncertainty.

[![Interactive study showing paired loss differences and cumulative results](https://raw.githubusercontent.com/dongos-ai/volatilitylab/main/docs/industry-study.png)](https://github.com/dongos-ai/volatilitylab/blob/main/docs/industry-study.pdf)

## Why the benchmark matters

The 2005–2024 study compares a regression using each industry's own history with a version that adds peer returns. GJR-GARCH is a separate benchmark that reacts differently to positive and negative shocks.

| Value-weighted forecasts | Change in loss vs own history | Change in loss vs GJR-GARCH |
|---|---:|---:|
| Five sessions | 0.68% lower | 3.16% higher |
| Twenty sessions | 0.95% higher | 10.62% higher |

None of the [four planned comparisons](https://github.com/dongos-ai/volatilitylab/blob/main/research/industry/README.md#evidence-for-the-four-planned-comparisons) cleared the multiple-testing threshold. QLIKE measures forecast error on the variance scale. The experiment does not measure trading returns.

## Does the start date matter?

Two successive 20-session forecasts share 19 returns. Take every twentieth forecast instead, then change which of the first twenty dates starts the sequence. Each sequence has disjoint targets.

In the value-weighted study, adding peer data reduced loss against own history in **6 of 20 starts**. Depending on the start, peer loss ranged from 5.01% higher to 3.49% lower. At five sessions the count was **4 of 5**. GJR-GARCH beat the peer model for every start at both horizons. The sequences reuse much of the same history across offsets, so counting wins is a sensitivity check. The paired tests above measure uncertainty.

## Reproduce the comparison

Run `python scripts/check_industry_scores.py` with Python 3.12+ from the repository root. The [script](https://github.com/dongos-ai/volatilitylab/blob/main/scripts/check_industry_scores.py) verifies the published files, recomputes the loss differences and omits one year at a time. A December forecast that matures in January belongs to both years for this check. Later model fits retain their original history.

The [rolling fits](https://github.com/dongos-ai/volatilitylab/blob/main/src/industry/walk.py) train only on outcomes already observable at each forecast date. Consecutive twenty-day forecasts share nineteen returns. The [inference code](https://github.com/dongos-ai/volatilitylab/blob/main/src/evaluation/paired.py) resamples blocks of dates with all industries together.

## When two metrics disagree

A [second experiment](https://github.com/dongos-ai/volatilitylab/blob/main/research/calibration/README.md) tested a correction on a separate, earlier period from 1967 to 1989. Using 504 completed forecasts to adjust the scale cut five-day variance loss by **21.60%**, but absolute volatility error rose by **0.709 percentage points**. GJR-GARCH still recorded lower variance loss. Both periods are historical reconstructions.

## A test for future information

The [end-to-end test](https://github.com/dongos-ai/volatilitylab/blob/main/tests/test_pipeline_leakage_e2e.py) runs the same history twice, appending later dates the second time. Past regime probabilities must match exactly. A one-row prediction could previously round differently from a matrix calculation. The [scoring loop](https://github.com/dongos-ai/volatilitylab/blob/main/src/regimes/gmm.py) now uses consistent batch sizes and discards padding before returning results. The padding never enters a fit.

[Methodology](https://github.com/dongos-ai/volatilitylab/blob/main/docs/methodology.md) · [Model card](https://github.com/dongos-ai/volatilitylab/blob/main/docs/model_card.md) · [Frontend code](https://github.com/dongos-ai/volatilitylab/tree/main/web/src)
