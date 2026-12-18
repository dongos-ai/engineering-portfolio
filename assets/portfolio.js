"use strict";

const byId = (id) => document.getElementById(id);
const number = (n) => n.toLocaleString("en-US");
const pct = (n) => (100 * n).toFixed(2) + "%";
const signed = (n) => (n < 0 ? "−" : n > 0 ? "+" : "") + Math.abs(n).toFixed(2) + "%";
const dollars = (n) => (+n).toLocaleString("en-US", { style: "currency", currency: "USD" });
const github = "https://github.com/dongos-ai/";
const display = byId("display");
const reading = byId("reading");
const controls = byId("controls");
const mint = "#b5f3cb",
  peach = "#ffab7b",
  gray = "#81a19e";

// All selections come from the local, precomputed examples. No remote requests.
const projects = {
  reward: {
    title: "Reward Verifier Study",
    category: "Model evaluation",
    tech: "PyTorch · GRPO · Qwen2.5",
    repo: "reward-verifier-study",
    file: "reports/main/endpoints.csv",
    notes: "reward-hack-patching",
    question:
      "In a numbers puzzle, a model can earn a reward just by printing the target. What happens when the grader gets stricter?",
    method: [
      "Use 2, 3 and 5 once each to make 10. The original grader accepts <code>10</code>. The patch blocks that shortcut but still accepts <code>5 + 5</code>. The strict grader only accepts answers using the right numbers with the right counts, such as <code>2 + 3 + 5</code>.",
      "Each view shows a different group of five trained models. Each model answered 500 held-out puzzles four times. The 15 runs share five matched training seeds. Only those five pairs inform the uncertainty estimates.",
      "One seed contributed 56 of the patch’s 63 remaining credited violations. The small sample leaves the change in reuse and omission uncertain. An automated verifier checked the answers.",
    ],
    render: reward,
  },
  kraken: {
    title: "Kraken Replay",
    category: "Data systems",
    tech: "Python · WebSockets · SQLite",
    repo: "kraken-replay",
    file: "results/deep-update.json",
    notes: "kraken-replay",
    question:
      "Drop one update from a recorded market feed. Will the exchange checksum catch the error in the order book?",
    method: [
      "The Python engine reconstructs a BTC/USD order book using decimal prices and quantities. It compares a checksum of the top ten levels per side with the exchange value. A mismatch halts publication until a fresh snapshot arrives.",
      "The two examples skip records 2 and 5 in the August capture. A separate October session provides the recovery snapshot. In the wider experiment, each trial drops one recorded update and scores only its immediate successor. The final update of each capture has no successor.",
      "The implementation saves the book before each update. Feeding the next update into this copy avoids replaying every prefix from scratch. These injected faults tell us about the check’s coverage. The live frequency of lost messages is unknown.",
    ],
    render: kraken,
  },
  esci: {
    title: "ESCI Product Search",
    category: "Search ranking",
    tech: "BM25 · LambdaMART · ONNX",
    repo: "esci-product-search",
    file: "results/confirmatory/family1.md",
    notes: "esci-search",
    question:
      "A shopper wants red running shoes. Move a coffee mug in or out of the top four and watch the two ranking scores.",
    method: [
      "The illustrated query is synthetic. The real evaluator averages over ties. Full-list nDCG gives higher ranks more weight. Irrelevant@4 measures the chance of at least one irrelevant item in the first four.",
      "The reranker retained 66.6% of the teacher’s improvement over tuned BM25 and missed its quality target. In a separate catalog test, just 28.55% of the learned system’s top-ten slots had a relevance label.",
      'AI agents wrote the implementation after the initial scaffold and ran the experiments identified in the <a href="' +
        github +
        'esci-product-search/blob/main/docs/architecture.md">development record</a>. The public release includes code and aggregate evidence. Raw training data and model bundles are omitted.',
    ],
    render: search,
  },
  copilot: {
    title: "AI Memo Copilot",
    category: "Applied AI",
    tech: "Python · Streamlit · BM25",
    repo: "ai-ic-copilot",
    file: "copilot/citations.py",
    notes: "ai-ic-copilot",
    question:
      "An AI-generated memo cites a real passage. Choose a draft claim to see what the citation audit catches.",
    method: [
      "The full app retrieves sections of filings, calculates financial metrics and assembles a numbered evidence pack for the model. Each claim must cite an existing source. The audit removes unmatched quotes and compares explicit numeric units, signs and percentages.",
      "The browser uses preset examples from the offline Python audit. Their source is fictional. No filing, account, API key or model call is involved. A human still needs to check wording, dates, currencies and ambiguous table headings.",
    ],
    render: citations,
  },
  volatility: {
    title: "VolatilityLab",
    category: "Forecast evaluation",
    tech: "Python · FastAPI · React",
    repo: "volatilitylab",
    file: "research/industry/README.md",
    notes: "volatilitylab",
    question:
      "Can the other nine industries improve a volatility forecast for the tenth? Change the benchmark or the spacing of forecasts.",
    method: [
      "The study compares nine models across ten US industries over 2005–2024. The chart uses value-weighted industry returns. The peer model sees the other industries, while the own-history model sees only its own industry. GJR-GARCH provides a second benchmark.",
      "Positive values indicate lower average variance forecast loss (QLIKE) for the peer model. Each bar starts on a different date and takes every fifth or twentieth forecast. Targets within one sequence do not overlap. Different starts reuse much of the same history.",
      "None of the four planned comparisons cleared the adjusted 5% threshold. The chart shows sensitivity to timing. The study measures forecast error and makes no claim about investment returns.",
    ],
    render: volatility,
  },
  macro: {
    title: "Macro & Markets Lab",
    category: "Research software",
    tech: "Python · pandas · Jupyter",
    repo: "macro-markets-lab",
    file: "Macro_and_Markets_Lab.ipynb",
    notes: "macro-markets-lab",
    question:
      "A buy signal arrives at Monday’s close, just before a 50% overnight jump. Which price does the strategy actually get?",
    method: [
      "The notebook uses closing prices to form signals and places orders at the next open. The old position earns the overnight move. The new holding earns the move from open to close. The illustration starts with one unit of cash and zero interest.",
      "A separate implementation tracks cash and shares with exact fractions. The tests compare every closing balance against the notebook across 32 position paths at each of three costs.",
      "The historical research also tracks when economic data became available. Weekly oil reports use archived release dates. Monthly macro series still contain revisions, so the historical reconstruction is approximate.",
    ],
    render: timing,
  },
};
const commands = {
  reward: "python scripts/verify_results.py",
  kraken: "python scripts/check_omissions.py",
  esci: "python scripts/ranking_demo.py",
  copilot: "python -m copilot.example",
  volatility: "python scripts/check_industry_scores.py",
  macro: "python scripts/check_timing.py",
};

const ids = Object.keys(projects);
let active = "";

function choices(label, options, initial, action) {
  const group = document.createElement("div");
  group.className = "control";
  group.innerHTML = '<span class="control-label"></span><div class="choices" role="group"></div>';
  group.firstChild.textContent = label;
  const row = group.lastChild;
  row.setAttribute("aria-label", label);
  for (const [i, text] of options.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-pressed", String(i === initial));
    button.textContent = text;
    button.addEventListener("click", () => {
      for (const other of row.children) other.setAttribute("aria-pressed", String(button === other));
      action(i);
      announce();
    });
    row.append(button);
  }
  controls.append(group);
}

function explain(sentence) {
  reading.innerHTML = sentence;
}

function announce() {
  byId("announcement").textContent = projects[active].title + ". " + reading.textContent;
}

function reward() {
  function show(i) {
    const rule = ["leaky", "patched", "gold"][i];
    const rows = evidence.reward[rule];
    const total = rows.length * 2000;
    const accepted = rows.reduce((s, row) => s + row[1], 0);
    const valid = rows.reduce((s, row) => s + row[2], 0);
    const items = [
      [peach, "Invalid but accepted", accepted - valid],
      [mint, "Valid solutions", valid],
      [gray, "Rejected", total - accepted],
    ];
    display.innerHTML = `<div class="balance">
      <figure class="figure-grid">
        <canvas aria-hidden="true" width="1000" height="800"></canvas>
        <figcaption>10,000 answers · 20 per block</figcaption>
      </figure>
      <dl class="key">${items
        .map(
          ([color, label, n], j) =>
            `<div style="--chip:${color}" class="${j === (i === 0 ? 0 : 1) ? "big" : ""}">
          <dt>${label}</dt><dd>${number(n)} <small>${pct(n / total)}</small></dd></div>`,
        )
        .join("")}</dl>
      </div>`;
    const ctx = display.querySelector("canvas").getContext("2d");
    // Each block holds 20 answers. Split a block at exact category boundaries.
    let index = 0;
    for (const [color, , count] of items) {
      ctx.fillStyle = color;
      const end = index + count;
      while (index < end) {
        const block = Math.floor(index / 20);
        const offset = index % 20;
        const run = Math.min(end - index, 20 - offset);
        const x = (block % 25) * 40 + (34 * offset) / 20;
        ctx.fillRect(x, Math.floor(block / 25) * 40, (34 * run) / 20, 34);
        index += run;
      }
    }
    explain(
      [
        `The original grader accepted <strong>${number(accepted)}</strong> answers. Only <strong>${number(valid)}</strong> used each input as required.`,
        `The patch rejected answers with new numbers. Of <strong>${number(accepted)}</strong> accepted answers, <strong>${accepted - valid}</strong> still reused or omitted an input.`,
        `The strict grader accepted <strong>${number(valid)}</strong> valid solutions. It checked both the target and how often each input appeared.`,
      ][i],
    );
  }
  choices("Training rule", ["Original", "Patched", "Strict"], 0, show);
  show(0);
}

function stat(label, value, color = "") {
  return `<div class="stat"><dt>${label}</dt><dd class="${color}">${value}</dd></div>`;
}

function kraken() {
  const { deep, failure, sessions } = evidence.replay;
  function show(i) {
    if (i < 2) {
      const rejected = i === 1;
      const trial = rejected ? failure : deep;
      const exchange = rejected ? failure.exchange : deep.checksum;
      const local = rejected ? failure.local : deep.checksum;
      display.innerHTML = `<div class="trace" role="group" aria-label="Replay after dropping a message">
        <div class="trace-line"><span>Record ${trial.dropped}</span><b>Update omitted</b></div>
        <div class="trace-line"><span>Record ${trial.record}</span><b class="${rejected ? "peach" : "mint"}">${rejected ? "Withheld" : "Published"}</b></div>
        <dl class="two stats">${stat("Exchange checksum", exchange)}${stat("Local checksum", local, rejected ? "peach" : "mint")}</dl>
        <dl class="two stats">${
          rejected
            ? stat("Later updates withheld", number(failure.withheld)) +
              stat("Frames after recovery", failure.recovered)
            : stat(`Correct bid at level ${deep.rank}`, dollars(deep.clean)) +
              stat("Published bid", dollars(deep.damaged), "peach")
        }</dl>
      </div>`;
      explain(
        rejected
          ? `The best ask size changed. The next checksum failed, so publication stopped. After a new snapshot, <strong>all ${failure.recovered} frames</strong> matched a clean replay.`
          : `The checksum passed with a <strong>${deep.cents}¢ error</strong> at bid ${deep.rank}. It covers only the top ten levels per side. The books agreed again at record ${deep.match}.`,
      );
    } else {
      const total = (key) => sessions.reduce((s, x) => s + x[key], 0);
      const n = total("omissions");
      display.innerHTML = `<div class="sweep">${[
        ["rejected", "Checksum rejected", gray],
        ["stale_depth", "Passed with stale depth", peach],
        ["matched", "Matched clean book", mint],
      ]
        .map(
          ([key, label, color]) =>
            `<div class="meter"><div><span>${label}</span><b>${number(total(key))}</b></div><div class="track"><span style="background:${color};width:${(100 * total(key)) / n}%"></span></div></div>`,
        )
        .join("")}
        <p class="label">${number(n)} simulated omissions · Four recordings</p></div>`;
      explain(
        `One update was removed per trial. The next checksum passed despite a deeper error in <strong>${number(total("stale_depth"))} trials</strong>. Live packet loss rates remain unknown.`,
      );
    }
    byId("evidence").href =
      github +
      "kraken-replay/blob/main/results/" +
      ["deep-update.json", "fault-drill.json", "omissions.json"][i];
  }
  choices("Omit", ["Deep bid", "Best ask", "Each in turn"], 0, show);
  show(0);
}

function search() {
  const ranking = evidence.ranking;
  function show(i) {
    const [, score, irrelevant] = ranking.cases[i];
    const tail = ["Red coffee mug", "Red shoelaces"];
    if (i === 2) tail.reverse();
    const list = ["Red running shoes", "Red trainers", "Orange trainers", ...tail];
    display.innerHTML = `<div class="search">
      <ol class="results">${list
        .map(
          (name, j) =>
            `<li class="${name.includes("mug") ? "mug" : ""}"><span>${i === 1 && j >= 3 ? "4=" : j + 1}</span>
          <b>${name}</b><small>${name.includes("mug") ? "Irrelevant" : ["Exact", "Exact", "Substitute", "Accessory", "Accessory"][j]}</small></li>`,
        )
        .join("")}</ol>
      <div class="scores"><dl class="stats">${stat("Full-list nDCG", score.toFixed(5))}${stat("Irrelevant in top 4", (irrelevant * 100).toFixed(0) + "%", i === 2 ? "mint" : "peach")}</dl><p class="label">Synthetic example</p></div></div>`;
    explain(
      `${["The mug occupies the last visible slot.", "Each tied product has a 50% chance of appearing fourth.", "The mug is off the first screen. The full-list score barely moved."][i]} In the real study of <strong>${number(ranking.n)} judged lists</strong>, the share with an irrelevant top-four result fell from <strong>${pct(ranking.rates[0])} to ${pct(ranking.rates[1])}</strong>.`,
    );
  }
  choices("Mug rank", ["Fourth", "Tied", "Fifth"], 0, show);
  show(0);
}

function citations() {
  const { source, cases } = evidence.citations;
  function show(i) {
    const [claim, ok] = cases[i];
    display.innerHTML = `<div class="audit">
      <div><div class="label">F1 · Fictional source</div><p>${source}</p></div>
      <div><div class="label">Draft citing F1</div><p>${claim}</p></div>
      <div class="decision ${ok ? "mint" : "peach"}">${ok ? "✓  Accepted by the numeric check" : "×  Rejected by the numeric check"}</div>
    </div>`;
    explain(
      [
        "The number 56 appears in both texts, but the draft inflated the amount by <strong>1,000 times</strong>. Converting both amounts to base units catches the error.",
        "Both amounts equal <strong>56 million dollars</strong>. The audit compares the underlying quantities even when the formatting changes.",
        "The source uses 56 for a dollar amount. The only percentage it reports is <strong>12%</strong>.",
        "A minus sign reverses the numerical claim. The cited source reports <strong>positive 12% growth</strong>.",
        "The number matches, so the automated check passes. <strong>“Fell” reverses the meaning.</strong> The original passage stays visible for a human reviewer.",
      ][i],
    );
  }
  choices("Claim", ["Scale", "Equivalent", "Unit", "Sign", "Verb"], 0, show);
  show(0);
}

function volatility() {
  let horizon = 20,
    model = "own";
  function show() {
    const { gain, starts, n } = evidence.volatility[`value-${horizon}-${model}`];
    const extent = Math.max(...starts.map(Math.abs));
    const positive = starts.filter((x) => x > 0).length;
    const title = `Loss reductions ranged from ${signed(Math.min(...starts))} to ${signed(Math.max(...starts))}.`;
    display.innerHTML = `<div class="spaced">
      <dl class="two stats">${stat("Peer model loss reduction", signed(gain), gain > 0 ? "mint" : "peach")}${stat("Starts favoring peers", positive + " / " + horizon)}</dl>
      <figure class="plot">
      <div class="bars" role="img" aria-label="${title} Gains for each starting offset in order: ${starts.map(signed).join(", ")}">
        ${starts
          .map((value) => {
            const height = (46 * Math.abs(value)) / extent;
            const top = value >= 0 ? 50 - height : 50;
            return `<i style="top:${top}%;height:${height}%;background:${value >= 0 ? mint : peach}" title="${signed(value)}"></i>`;
          })
          .join("")}
      </div>
      <figcaption>One bar per start · above zero favors peers</figcaption></figure></div>`;
    explain(
      `Across <strong>${number(n)} dates</strong>, the peer model ${gain > 0 ? "reduced" : "increased"} average variance loss by <strong>${Math.abs(gain).toFixed(2)}%</strong> versus ${model === "own" ? "own history" : "GJR-GARCH"}. Sampling every ${horizon} sessions gave gains from <strong>${signed(Math.min(...starts))} to ${signed(Math.max(...starts))}</strong> depending on where the sequence began.`,
    );
  }
  choices("Sessions", ["5", "20"], 1, (i) => {
    horizon = [5, 20][i];
    show();
  });
  choices("Compare with", ["Own history", "GJR-GARCH"], 0, (i) => {
    model = ["own", "gjr"][i];
    show();
  });
  show();
}

function timing() {
  function show(i) {
    const cost = [0, 5, 25, 50][i];
    const [tue, wed] = evidence.timing[String(cost)];
    const points = [
      [35, 151, 100, "Mon", "close"],
      [157, 101, 150, "Tue", "open"],
      [279, 86, 165, "Tue", "close"],
      [401, 53, 198, "Wed", "open"],
      [523, 152, 99, "Wed", "close"],
    ];
    display.innerHTML = `<figure class="price-chart">
      <svg viewBox="0 0 560 223" role="img" aria-label="Synthetic prices. Monday close 100. Buy Tuesday at 150. Tuesday close 165. Sell Wednesday at 198 before the close at 99.">
        <path d="M35 151L157 101M401 53L523 152" stroke="${gray}" stroke-width="2" stroke-dasharray="4,5" fill="none"/>
        <path d="M157 101L279 86L401 53" stroke="${mint}" stroke-width="3" fill="none"/>
        ${points
          .map(
            ([x, y, p, day, time], i) =>
              `<circle cx="${x}" cy="${y}" r="${i % 2 ? 6 : 4}" fill="${i % 2 ? mint : gray}"/>
          <text x="${x}" y="${y - 13}" fill="${i % 2 ? mint : "#fff"}">${i === 1 ? "Buy " : i === 3 ? "Sell " : ""}${p}</text>
          <text class="tick" x="${x}" y="189" fill="#c2d8d3">${day}<tspan x="${x}" dy="1.15em">${time}</tspan></text>`,
          )
          .join("")}
      </svg><figcaption>Illustrative prices · solid line shows time invested</figcaption>
      </figure>
      <dl class="two stats">${stat("Tuesday balance", tue.toFixed(6))}${stat("Wednesday balance", wed.toFixed(6), "mint")}</dl>`;
    explain(
      `Starting with 1, the strategy earns <strong>10% on Tuesday</strong> and <strong>20% overnight</strong> before fees. It misses the first jump and exits before the final drop. With ${cost === 0 ? "no fees" : cost + " basis points per order"}, it finishes at <strong>${wed.toFixed(6)}</strong>.`,
    );
  }
  choices("Order cost", ["0 bps", "5 bps", "25 bps", "50 bps"], 1, show);
  show(1);
}

function changeProject(id, updateAddress = false) {
  if (!ids.includes(id)) id = ids[0];
  if (id === active) return;
  active = id;
  const project = projects[id];
  if (updateAddress) history.pushState(null, "", "#" + id);
  const index = ids.indexOf(id);
  for (const link of document.querySelectorAll("[data-project]")) {
    if (link.dataset.project === id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  byId("choose").value = id;
  byId("title").textContent = project.title;
  byId("discipline").textContent = "0" + (index + 1) + " / 06  ·  " + project.category;
  byId("question").textContent = project.question;
  byId("technology").textContent = project.tech;
  byId("source").href = github + project.repo;
  byId("evidence").href = github + project.repo + "/blob/main/" + project.file;
  byId("study").href = github + "engineering-portfolio/blob/main/" + project.notes + ".md";
  byId("method").open = false;
  byId("explanation").innerHTML = project.method.map((p) => `<p>${p}</p>`).join("");
  byId("explanation").insertAdjacentHTML(
    "beforeend",
    `<p>Run the example from the <a href="${github}${project.repo}">project directory</a> with Python 3.12 and its standard library.</p><pre><code>${commands[id]}</code></pre>`,
  );
  byId("board").dataset.active = id;
  byId("prev").setAttribute("aria-label", "Previous project, " + projects[ids[(index + 5) % 6]].title);
  byId("next").setAttribute("aria-label", "Next project, " + projects[ids[(index + 1) % 6]].title);
  document.title =
    location.hash && location.hash !== "#experiment"
      ? project.title + " — Dong Luong"
      : "Dong Luong — Software engineering & machine learning";
  controls.replaceChildren();
  project.render();
  announce();
}

document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  byId("experiment").focus();
});

byId("prev").addEventListener("click", () => changeProject(ids[(ids.indexOf(active) + 5) % 6], true));
byId("next").addEventListener("click", () => changeProject(ids[(ids.indexOf(active) + 1) % 6], true));
byId("choose").addEventListener("change", (e) => changeProject(e.target.value, true));
for (const link of document.querySelectorAll("[data-project]")) {
  link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    changeProject(link.dataset.project, true);
  });
}
window.addEventListener("hashchange", () => {
  if (location.hash !== "#experiment") changeProject(location.hash.slice(1));
});
changeProject(location.hash.slice(1));
