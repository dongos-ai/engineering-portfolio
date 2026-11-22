# ESCI Search

This project studies how to rank relevant products near the top of shopping results when queries encode attributes or exclusions. The system retrieves candidates from about 1.2 million products using BM25 and approximate dense search, fuses the candidate lists, and uses LambdaMART and a short-list cross-encoder reranker. The serving path targets CPUs.

## Held-out evaluation

A registered comparison used 8,956 held-out queries. Against tuned BM25, the FP32 reranker increased full-list nDCG from **0.83653 to 0.86666** and reduced **Irrelevant@4 from 25.09% to 20.55%**, an 18.1% relative reduction. The simultaneous 99.375% interval for the nDCG gain was **+0.02635 to +0.03396**.

The student missed its noninferiority margin against the teacher. A separate int8 versus FP32 comparison met its equivalence margin for the tested operating point. Catalog-level comparisons used bounds for incomplete relevance judgments, and possible starting-checkpoint exposure to the benchmark remains unresolved.

## Design decision

The evaluation keeps candidate retrieval and reranking comparisons separate. It records the effect of missing judgments and uses query-cluster resampling for uncertainty. That makes it possible to distinguish an improvement on the judged benchmark from an uncertain claim about all available products.
