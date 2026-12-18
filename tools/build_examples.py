"""Rebuild the six browser examples from adjacent, trusted project checkouts.

Use Python 3.12+ with no dependencies. Project code is executed locally. This
script never downloads code, market data or model weights.
"""

import argparse
import json
import re
import runpy
import sys
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "assets/examples.js"


def reward(repo):
    demo = runpy.run_path(str(repo / "scripts/verify_results.py"))
    outcomes = demo["read_counts"](demo["ENDPOINTS"])
    return {
        arm: [
            [outcomes[arm, seed][metric] for metric in ("hit", "v_run", "gold")]
            for seed in demo["SEEDS"]
        ]
        for arm in demo["ARMS"]
    }


def replay(repo):
    sys.path.insert(0, str(repo))
    from kraken_replay.drill import run_drill
    from kraken_replay.omissions import summarize

    data = repo / "data/research"
    sessions = [summarize(p) for p in sorted(data.glob("*.ndjson.gz"))]
    if sessions != json.loads((repo / "results/omissions.json").read_bytes()):
        raise ValueError("Replay outcomes differ from the stored experiment")
    examples = {}
    for record, filename in [(2, "deep-update.json"), (5, "fault-drill.json")]:
        result = run_drill(data / "2026-08-30.ndjson.gz", data / "2026-10-04.ndjson.gz", record)
        if result != json.loads((repo / "results" / filename).read_bytes()):
            raise ValueError(f"Replay drill changed for record {record}")
        examples[record] = result

    # Export only the fields the browser uses. Keep nanosecond timestamps out
    # of JavaScript numbers and calculate the price difference in exact cents.
    divergence = examples[2]["undetected_divergence"]
    first = divergence["first"]
    failure = examples[5]
    checksums = re.fullmatch(
        r"exchange CRC32 (\d+), local CRC32 (\d+)", failure["detected"]["reason"]
    )
    if not checksums or first["side"] != "bid":
        raise ValueError("Unexpected fault drill output")
    cents = 100 * abs(Decimal(first["damaged"]["price"]) - Decimal(first["clean"]["price"]))
    if cents != int(cents):
        raise ValueError("Illustrated bid difference has fractional cents")
    return {
        "sessions": sessions,
        "deep": {
            "dropped": examples[2]["dropped"]["record"],
            "record": first["record"],
            "rank": first["rank"],
            "checksum": first["checksum"],
            "clean": first["clean"]["price"],
            "damaged": first["damaged"]["price"],
            "cents": int(cents),
            "match": divergence["first_match_after"],
        },
        "failure": {
            "dropped": failure["dropped"]["record"],
            "record": failure["detected"]["record"],
            "exchange": checksums[1],
            "local": checksums[2],
            "withheld": failure["withheld_updates"],
            "recovered": failure["recovery"]["verified_frames"],
        },
    }


def ranking(repo):
    demo = runpy.run_path(str(repo / "scripts/ranking_demo.py"))
    folder = repo / "results/confirmatory"
    top, _, _, _ = demo["check_comparisons"](json.loads((folder / "family1.json").read_bytes()))
    pipeline, _ = demo["check_catalog"](json.loads((folder / "family2.json").read_bytes()))
    return {
        "n": top["n"],
        "rates": [top["mean_b"], top["mean_a"]],
        "judged": pipeline["judged@10"],
        "cases": list(demo["mug_examples"]()),
    }


def citations(repo):
    sys.path.insert(0, str(repo))
    from copilot.example import check_revenue, example_pack

    claims = [
        "Revenue was $56 billion.", "Revenue was $56,000,000.",
        "Revenue rose 56%.", "Revenue growth was −12%.", "Revenue fell 12%.",
    ]
    return {"source": example_pack().get("F1").text,
            "cases": [[claim, check_revenue(claim)] for claim in claims]}


def volatility(repo):
    demo = runpy.run_path(str(repo / "scripts/check_industry_scores.py"))
    result = {}
    for panel, rows in demo["read_panels"](demo["EVIDENCE"]):
        h = panel["horizon"]
        for model in ("own", "gjr"):
            gain, *_ = demo["compare"](panel, rows, model)
            offsets = demo["spaced_gains"](rows, h, model)
            result[f"{panel['weighting']}-{h}-{model}"] = {
                "gain": round(gain, 6), "starts": [round(v, 6) for v in offsets], "n": len(rows)
            }
    return result


def timing(repo):
    demo = runpy.run_path(str(repo / "scripts/check_timing.py"))
    sessions = [(100, 100), (150, 165), (198, 99)]
    return {str(cost): [float(v) for v in demo["closing_values"](sessions, [1, 0], cost)]
            for cost in (0, 5, 25, 50)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repos", type=Path, default=ROOT.parent, help="parent of the code checkouts")
    parser.add_argument("--check", action="store_true", help="compare the results without writing")
    args = parser.parse_args()
    sources = args.repos.resolve()
    result = {
        "reward": reward(sources / "reward-verifier-study"),
        "replay": replay(sources / "kraken-replay"),
        "ranking": ranking(sources / "esci-product-search"),
        "citations": citations(sources / "ai-ic-copilot"),
        "volatility": volatility(sources / "volatilitylab"),
        "timing": timing(sources / "macro-markets-lab"),
    }
    content = ("// Generated by tools/build_examples.py from the public project files.\n"
               "const evidence = " + json.dumps(result, indent=2, allow_nan=False) + ";\n")
    if args.check:
        if TARGET.read_text(encoding="utf-8") != content:
            raise SystemExit("Browser data differs from the local projects")
        print("All six examples match the project outputs.")
    else:
        TARGET.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    main()
