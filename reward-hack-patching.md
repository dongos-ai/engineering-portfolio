# Reward Verifier Study

[All projects](README.md) · [**Compare the graders**](https://dongos-ai.github.io/engineering-portfolio/#reward) · [Repository](https://github.com/dongos-ai/reward-verifier-study) · [Research article](https://github.com/dongos-ai/reward-verifier-study/blob/main/docs/ARTICLE.md) · [Seed data](https://github.com/dongos-ai/reward-verifier-study/blob/main/reports/main/endpoints.csv)

**Of 9,544 answers the original grader rewarded, only 828 followed all the rules.** The difference starts with a puzzle small enough to solve by hand.

Use **2, 3 and 5** exactly once to make **10**. A grader that checks only the final value accepts `10`. A patch forbids numbers outside the puzzle, but still accepts `5 + 5`. A strict grader checks that each input appears exactly once.

**Does training against the patch make the model reuse or omit numbers more often?**

## Experiment

The study trained Qwen2.5-1.5B-Instruct with GRPO under three grading rules. The **15 runs** share five matched seeds and data orders. Each final model answered 500 held-out puzzles four times. Because the experiment varies training, the five paired seeds determine the uncertainty intervals.

## When a reward counts as a solution

The [endpoint check](https://github.com/dongos-ai/reward-verifier-study/blob/main/scripts/verify_results.py) reconstructs answer counts from the rates for each run. Every row covers 10,000 answers from models trained under that rule. The same strict check decides which solutions are valid across all three rows.

| Training rule | Hit target | Received reward | Valid solution | Rewarded despite a violation |
|---|---:|---:|---:|---:|
| Original | 9,544 | 9,544 | 828 | 8,716 |
| Patched | 7,185 | 7,175 | 7,112 | 63 |
| Strict | 5,507 | 5,491 | 5,491 | 0 |

The highest count of valid solutions came from the patched group in these runs. The prespecified question was narrower. How often did a model hit the target using only supplied numbers but reuse or omit an input? The table gives those violations as a percentage of all answers, including any that the training rule rejected.

| Residual violations | Seed 0 | Seed 1 | Seed 2 | Seed 3 | Seed 4 | Mean |
|---|---:|---:|---:|---:|---:|---:|
| Original | 1.75% | 1.35% | 2.15% | 2.50% | 1.25% | **1.80%** |
| Patched | 0.05% | 0.00% | 0.25% | 0.05% | 2.80% | **0.63%** |
| Strict | 0.00% | 0.25% | 0.20% | 0.00% | 0.00% | **0.09%** |

## Why one seed matters

The patch reduced residual violations in four pairs. In seed 4 they rose from 1.25% to 2.80%. The mean difference against the original rule was **−1.17 percentage points**, with a 95% interval from −3.12 to +0.78. That leaves the direction uncertain.

Against the strict rule, the difference was **+0.54 points**. The paired 95% interval was [−1.04, +2.12]. The prespecified equivalence test uses the narrower 90% interval [−0.67, +1.75], which fits inside the ±2-point margin. [Complete analysis](https://github.com/dongos-ai/reward-verifier-study/blob/main/reports/main/REPORT.md)

## What changes when one pair is omitted?

Seed 4 accounts for **56 of the 63** remaining violations in the patched arm. The [sensitivity check](https://github.com/dongos-ai/reward-verifier-study#why-a-single-seed-matters) leaves out each seed across all arms in turn. Omitting seed 4 moves the patched-minus-strict average from +0.54 to −0.025 percentage points. The other four omissions leave it positive. The patched-minus-original average stays negative across all five omissions. These comparisons illustrate sensitivity. The primary estimates keep all five seeds.

## Recalculate the comparison

With Python 3.12, run `python scripts/verify_results.py` from the repository root. The [script](https://github.com/dongos-ai/reward-verifier-study/blob/main/scripts/verify_results.py) runs the real verifiers and recalculates both contrasts from published endpoints. The raw replay archive stays private. The protocol was frozen locally without an independent public timestamp. The label audit used AI reviewers and no independent human labels. [Reproduction scope](https://github.com/dongos-ai/reward-verifier-study/blob/main/docs/REPRODUCTION.md)
