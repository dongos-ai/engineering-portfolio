# Reward Hack Patching

This project studies reward shortcuts in Countdown, an arithmetic task where the model must reach a target using supplied numbers. It compares a leaky reward rule, a patched rule, and a strict verifier that checks the expression itself. The controlled comparison uses Qwen2.5-1.5B with GRPO across **15 training runs and five matched seeds**.

## What the experiment showed

Residual hacking under the patch was **0.54 percentage points higher** than under the strict verifier. The paired 95% interval ran from **−1.04 to +2.12 points**. The prespecified equivalence analysis used two one-sided tests with a **±2-point margin** and met that criterion (p = 0.031). Replacement of one shortcut with another, in the comparison against the unpatched arm, remained inconclusive.

## Reproducibility

A CPU-only rerun checked the retained analysis inputs and regenerated **44 CSV and PNG outputs byte for byte**. The results apply to this arithmetic task, model, and training protocol. They do not establish general resistance to reward hacking.
