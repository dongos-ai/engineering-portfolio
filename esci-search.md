# ESCI Product Search

[All projects](README.md) · [**Move the mug**](https://dongos-ai.github.io/engineering-portfolio/#esci) · [Repository](https://github.com/dongos-ai/esci-product-search) · [Run the evaluator](https://github.com/dongos-ai/esci-product-search#try-the-evaluator)

A shopper searches for red running shoes. A red mug lands fourth. Move it down one spot and the top four become relevant, yet the full-list ranking score barely moves.

## Two ways to score the same list

Run `python scripts/ranking_demo.py` from the repository root with Python 3.12. The [example](https://github.com/dongos-ai/esci-product-search/blob/main/scripts/ranking_demo.py) calls the [study evaluator](https://github.com/dongos-ai/esci-product-search/blob/main/src/esci_search/evaluator.py) without a dataset download or model weights.

| Mug position in the five-item example | Full-list nDCG | Probability of an irrelevant item in the top four |
|---|---:|---:|
| Fourth | 0.99974 | 100% |
| Tied for fourth | 0.99987 | 50% |
| Fifth | 1.00000 | 0% |

The synthetic example isolates the cutoff. The **measured comparison** below comes from a separate benchmark.

## Search design

A lexical index matches terms, and a dense index finds similar products in a catalog of **1,215,854 items**. Rank fusion combines the candidates. The learned CPU pipeline uses LambdaMART and a distilled cross-encoder to rerank a shortlist. [Architecture](https://github.com/dongos-ai/esci-product-search/blob/main/docs/design.md)

## Held-out evidence

Across [8,956 judged queries](https://github.com/dongos-ai/esci-product-search/blob/main/results/confirmatory/family1.md), the FP32 student improved full-list nDCG from **0.83653 to 0.86666** over tuned BM25. The share of result lists containing an irrelevant top-four product fell from **25.09% to 20.55%**, an 18.1% relative reduction. The teacher scored **0.88179**. The student retained **66.6%** of the teacher’s gain over BM25, but its 0.01512 shortfall exceeded the preset 0.004884 margin. The demo checks all three comparisons against the public per-system scores.

## What the catalog leaves unknown

In the [separate catalog study](https://github.com/dongos-ai/esci-product-search/blob/main/results/confirmatory/family2.md), BM25 returned 41 empty lists. The learned pipeline returned products for every query. Only **28.55%** of the learned pipeline’s top-ten slots had relevance labels.

The demo constructs two short lists. A puts an exact result first and an unknown product second. B puts a different unknown product first and a substitute second. A wins if both unknowns are irrelevant. A also wins if both are exact. Yet B wins if its unknown is exact and A’s is irrelevant. That is why the two shared assumptions cannot settle which system ranks the full catalog better.

The benchmark cannot establish changes in sales or clicks. Possible exposure of starting checkpoints to the benchmark remains unresolved.

**Authorship and access.** As the [development record](https://github.com/dongos-ai/esci-product-search/blob/main/docs/architecture.md) explains, AI agents wrote the implementation after the initial scaffold at the owner’s request. The repository identifies agent-run measurements. The public copy contains code, reports and aggregate data. Raw data and trained bundles are omitted.
