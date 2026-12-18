# Dong Luong · Software engineering and machine learning

[**Explore the interactive portfolio**](https://dongos-ai.github.io/engineering-portfolio/) · [One-page PDF](Dong-Luong-Engineering-Portfolio.pdf) · [Run the examples](#run-the-examples)

A grader accepts an answer that breaks the puzzle rules. A market feed passes a checksum with a stale price. Both led me to the same question. **What can a passing test miss?**

## Start with a demo

**[Change the grading rule](https://dongos-ai.github.io/engineering-portfolio/#reward)** to see how many answers actually solved the puzzle. **[Drop a market update](https://dongos-ai.github.io/engineering-portfolio/#kraken)** to see when the replay engine stops publishing. All six demos run in the browser using saved results and small examples. No account or installation is required.

| Case study | What to look for | Demo |
|---|---|---|
| [Reward Verifier Study](reward-hack-patching.md) | The original grader accepted 9,544 of 10,000 answers. Only 828 used the inputs correctly. Compare 15 training runs with five matched seeds. | [Change rules](https://dongos-ai.github.io/engineering-portfolio/#reward) |
| [Kraken Replay](kraken-replay.md) | A Python engine tested 26,493 simulated message omissions. The next checksum passed with stale depth in 11,778 trials. | [Drop an update](https://dongos-ai.github.io/engineering-portfolio/#kraken) |
| [ESCI Product Search](esci-search.md) | On 8,956 judged lists, a reranker cut the share with an irrelevant top-four result from 25.09% to 20.55%. | [Move a product](https://dongos-ai.github.io/engineering-portfolio/#esci) |
| [AI Memo Copilot](ai-ic-copilot.md) | A citation audit detects a thousandfold error in a dollar amount. One changed verb can still reverse the meaning. | [Test a claim](https://dongos-ai.github.io/engineering-portfolio/#copilot) |
| [VolatilityLab](volatilitylab.md) | Across 20 possible starts, peer data improved 20-day forecasts over own history only six times in the value-weighted study. | [Switch benchmarks](https://dongos-ai.github.io/engineering-portfolio/#volatility) |
| [Macro & Markets Lab](macro-markets-lab.md) | A separate ledger checks overnight returns and trading costs. An archived calendar puts 803 weekly oil reports on their publication dates. | [Change a fee](https://dongos-ai.github.io/engineering-portfolio/#macro) |

The [ESCI development record](https://github.com/dongos-ai/esci-product-search/blob/main/docs/architecture.md) identifies the work done by AI agents. They wrote the implementation after the initial scaffold and ran the marked experiments.

## Run the examples

Use Python 3.12 from the root of each linked repository. These commands use the standard library and the files in the checkout. They need no keys, model weights or live data.

| Source | Command |
|---|---|
| [Reward Verifier · PyTorch, GRPO](https://github.com/dongos-ai/reward-verifier-study) | `python scripts/verify_results.py` |
| [Kraken · Python, WebSockets, SQLite](https://github.com/dongos-ai/kraken-replay) | `python scripts/check_omissions.py` |
| [ESCI · BM25, LambdaMART, ONNX](https://github.com/dongos-ai/esci-product-search) | `python scripts/ranking_demo.py` |
| [Copilot · Streamlit, BM25](https://github.com/dongos-ai/ai-ic-copilot) | `python -m copilot.example` |
| [VolatilityLab · FastAPI, React](https://github.com/dongos-ai/volatilitylab) | `python scripts/check_industry_scores.py` |
| [Macro & Markets · pandas, Jupyter](https://github.com/dongos-ai/macro-markets-lab) | `python scripts/check_timing.py` |

## How the site works

Open [index.html](index.html) in a downloaded copy or visit the [live site](https://dongos-ai.github.io/engineering-portfolio/). The page uses plain HTML, CSS and JavaScript. Both fonts, the PDF and the [example data](assets/examples.js) are local. The site makes no requests to a model provider, a market feed or an analytics service.

The [export script](tools/build_examples.py) runs Python code from the six projects. To verify the displayed data, put trusted checkouts with their original repository names beside this directory and run the following from this repository.

```sh
python -BIS tools/build_examples.py --check
```

Omit `--check` to refresh the data. The script reads published endpoints, replays four captures, runs synthetic examples and checks stored results. It does not train new models. [DM Sans](assets/dm-sans-LICENSE.txt) and [Newsreader](assets/newsreader-LICENSE.txt) use the SIL Open Font License.

## Aerospace GNC simulation

Built a Windows software-in-the-loop demo to exercise guidance, navigation, and control in two simulated landing scenarios. The demo records planner transitions and verifies the closed-loop result. The evaluation covers simulation only.
