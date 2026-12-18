# AI Investment Committee Copilot

[All projects](README.md) · [**Test a citation**](https://dongos-ai.github.io/engineering-portfolio/#copilot) · [Repository](https://github.com/dongos-ai/ai-ic-copilot) · [Run the offline example](https://github.com/dongos-ai/ai-ic-copilot#run-the-offline-example)

A footnote can point to a real document and still support the wrong conclusion. This Streamlit app keeps the original evidence beside a generated research memo and shows why the automated checks removed a claim.

## Try to fool the number check

In the [fictional example](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/example.py), source F1 says that revenue **rose 12% to $56 million**. Try the preset claims in the browser or edit the sentence in the Streamlit app.

| Draft | Result | Why |
|---|---|---|
| Revenue was $56 billion. | Removed | The scale changes the amount by a factor of 1,000. |
| Revenue was $56,000,000. | Kept | The two amounts agree in base units. |
| Revenue rose 21%. | Removed | The cited source contains no 21. |
| Revenue rose 56%. | Removed | The source reports $56 million, a dollar amount. |
| Revenue growth was −12%. | Removed | The source gives a positive percentage. |
| Revenue fell 12%. | Kept | The number matches even though the direction is wrong. |

The [citation audit](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/citations.py) also drops claims without a valid source ID and removes quotations it cannot match to a passage. In the fixed five-claim draft, three claims survive and one fabricated quotation is stripped. The reviewer still has to verify meaning.

## When the same digits mean different amounts

The audit converts signed values to base units using exact decimal arithmetic before rounding once at the precision in the draft. A claim of $416.2 billion can therefore match $416,161 million. A percentage belongs to a separate group of values.

The [unit tests](https://github.com/dongos-ai/ai-ic-copilot/blob/main/tests/test_citation_units.py) cover explicit table headings, nonbreaking spaces and amounts too large for binary floating-point arithmetic to distinguish. For grouped numbers in pipe-delimited tables with missing headings, the audit tries both the literal amount and a scale of millions. That ambiguity still requires a human to check the original table.

![Offline example with two fictional sources, removal reasons and a claim the reader can edit](https://raw.githubusercontent.com/dongos-ai/ai-ic-copilot/main/docs/citation-audit.png)

## How the live workflow differs

1. The [EDGAR client](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/edgar.py) retrieves a 10-K and structured facts. [Financial calculations](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/financials.py) produce the table independently of the model.
2. [BM25 retrieval](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/retrieval.py) selects text for each memo topic. Financial facts, flagged items and document passages receive distinct IDs.
3. With a provider configured, three analyst roles work in parallel. The Chair drafts a memo. The app checks the cited claims and links each surviving claim to its sources.

Run `python -m copilot.example` from the repository root with Python 3.11+. The command uses only the standard library. Live research needs an SEC contact and internet access. Model-backed analysis also needs a provider key and may send selected passages to that provider. The output is a draft for human review.

[Example tests](https://github.com/dongos-ai/ai-ic-copilot/blob/main/tests/test_example.py) · [Pipeline](https://github.com/dongos-ai/ai-ic-copilot/blob/main/copilot/pipeline.py)
