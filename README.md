# Dong Luong · Engineering portfolio

I explore how to tell when a model or a data pipeline has gone wrong. A missing market update, an irrelevant product in fourth place and a sentence that reverses the meaning of a source can all slip past a summary metric.

**Start with [Kraken Replay](kraken-replay.md)** for a systems project you can run in a browser. For machine learning, [ESCI Product Search](esci-search.md) shows why a small change in a ranking score can matter to a shopper.

## Projects

| Case study | What to look for | Repository |
|---|---|---|
| [Kraken Replay](kraken-replay.md) | A Python order book detects a missing update and recovers from a fresh snapshot. Two passes agree on all 4,853 frames. | [Code and demos](https://github.com/dongos-ai/kraken-replay) |
| [ESCI Product Search](esci-search.md) | A CPU reranker reduces the share of judged lists with an irrelevant top-four item from 25.09% to 20.55% across 8,956 queries. | [Code and evaluator](https://github.com/dongos-ai/esci-product-search) |
| [Reward Verifier Study](reward-hack-patching.md) | Fifteen training runs test whether patching one arithmetic shortcut makes another more common. One seed changes the interpretation. | [Code and seed data](https://github.com/dongos-ai/reward-verifier-study) |
| [VolatilityLab](volatilitylab.md) | A React dashboard and Python pipeline measure forecast error and interval coverage on the same held-out dates. | [Code and sample report](https://github.com/dongos-ai/volatilitylab) |
| [AI Investment Committee Copilot](ai-ic-copilot.md) | A Streamlit app traces claims to filings and flags unsupported numbers. An editable example shows where human review matters. | [Code and offline example](https://github.com/dongos-ai/ai-ic-copilot) |
| [Macro & Markets Lab](macro-markets-lab.md) | A Jupyter notebook tests next-open execution, delayed releases and how a historical result changes with trading costs. | [Notebook and tests](https://github.com/dongos-ai/macro-markets-lab) |

## Aerospace GNC simulation

Built a Windows software-in-the-loop demo to exercise guidance, navigation, and control in two simulated landing scenarios. The demo records planner transitions and verifies the closed-loop result. The evaluation covers simulation only.
