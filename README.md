# Dong Luong · Engineering portfolio

I study how much trust to put in a result. A market feed can pass its checksum with a stale price. A search model can score well while putting a coffee mug among running shoes. A citation can contain the right number and say the opposite of the source.

[One-page portfolio](Dong-Luong-Engineering-Portfolio.pdf) · [Run the examples](#run-the-examples)

## Where to start

- **Software engineering.** [Kraken Replay](kraken-replay.md) reconstructs an order book in Python. Drop one update and compare the published prices with a clean replay.
- **Machine learning.** [ESCI Product Search](esci-search.md) measures what survives model distillation. [Reward Verifier Study](reward-hack-patching.md) shows how one training seed can change an average.
- **Quantitative research.** [VolatilityLab](volatilitylab.md) tests nine forecasting methods on the same dates. [Macro & Markets Lab](macro-markets-lab.md) shows how trade timing changes a backtest.
- **Applied AI.** [Investment Committee Copilot](ai-ic-copilot.md) checks citations in a research memo. Try a false claim that passes the automated review.

## Projects

| Code | What the evidence shows |
|---|---|
| [Kraken Replay](https://github.com/dongos-ai/kraken-replay) · Python, WebSockets, SQLite | [A missing update](https://github.com/dongos-ai/kraken-replay/blob/main/results/deep-update.json) leaves bid 26 wrong for one frame while all ten checksummed levels per side agree. |
| [ESCI Product Search](https://github.com/dongos-ai/esci-product-search) · BM25, LambdaMART, ONNX | Across 8,956 judged queries, [irrelevant top-four results](https://github.com/dongos-ai/esci-product-search/blob/main/results/confirmatory/family1.md) fell from 25.09% to 20.55% of lists. The smaller model missed its quality target against the teacher. |
| [VolatilityLab](https://github.com/dongos-ai/volatilitylab) · Python, FastAPI, React | [Twenty years of data](https://github.com/dongos-ai/volatilitylab/blob/main/docs/industry-study.pdf) show no reliable reduction in variance forecast error from adding other industries’ returns. |
| [Reward Verifier Study](https://github.com/dongos-ai/reward-verifier-study) · PyTorch, GRPO | Across 15 runs with five matched seeds, [one seed](https://github.com/dongos-ai/reward-verifier-study/blob/main/reports/main/endpoints.csv) accounted for 56 of 63 remaining number-use violations under the patched rule. |
| [Investment Committee Copilot](https://github.com/dongos-ai/ai-ic-copilot) · Python, Streamlit, BM25 | The [offline audit](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/example.py) keeps three of five fictional claims. It rejects a wrong percentage but can miss a verb that reverses the meaning. |
| [Macro & Markets Lab](https://github.com/dongos-ai/macro-markets-lab) · pandas, Jupyter, Plotly | In a [historical SPY run](https://github.com/dongos-ai/macro-markets-lab/blob/main/docs/sample-run.md), raising the trading cost to 25 basis points erased the growth advantage at the reported precision. |

## Run the examples

Download the linked repository and run the command from its root with Python 3.12. The five commands use the standard library. The notebook example uses pandas. None of these examples needs a key, model weights or a live data feed.

| Project | First check |
|---|---|
| [Kraken](https://github.com/dongos-ai/kraken-replay#what-can-a-checksum-miss) | `python scripts/check_replay.py` |
| [ESCI](https://github.com/dongos-ai/esci-product-search#try-the-evaluator) | `python scripts/ranking_demo.py` |
| [VolatilityLab](https://github.com/dongos-ai/volatilitylab#can-the-other-nine-industries-improve-a-volatility-forecast) | `python scripts/check_industry_scores.py` |
| [Reward Verifier](https://github.com/dongos-ai/reward-verifier-study#try-the-three-grading-rules) | `python scripts/verify_results.py` |
| [Copilot](https://github.com/dongos-ai/ai-ic-copilot#run-the-offline-example) | `python -m copilot.example` |
| [Macro & Markets](https://github.com/dongos-ai/macro-markets-lab#try-the-execution-rule) | Run Cell 15 by itself in a fresh Jupyter kernel. |

The case studies distinguish simulated examples from measured results. The [ESCI development record](https://github.com/dongos-ai/esci-product-search/blob/main/docs/architecture.md) describes the AI agents that wrote the implementation after the initial scaffold and ran the marked experiments.

## Aerospace GNC simulation

Built a Windows software-in-the-loop demo to exercise guidance, navigation, and control in two simulated landing scenarios. The demo records planner transitions and verifies the closed-loop result. The evaluation covers simulation only.
