"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const lines = (s) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
const put = (sel, html) => ($(sel).innerHTML = html);
const groups = [
  [
    "问题与回答",
    { title: "专题标题", answer: "给顾客的直接回答", fit: "怎么判断适合", stop: "何时暂缓购买" },
  ],
  [
    "主款与随箱物品",
    {
      name: "主款名称",
      sku: "主款 SKU",
      url: "主款链接",
      spec: "关键规格与条件",
      box: "箱内物品或核对方法",
    },
  ],
  [
    "对比款",
    { alt: "对比款名称", altSku: "对比款 SKU", altUrl: "对比款链接", altSpec: "规格差异与适用限制" },
    "compare",
  ],
  ["按条件选择", { branch: "每行填写「条件 | 下一步」，含半角竖线" }],
  ["站内配件", { addon: "名称", addonUrl: "配件链接", addonSpec: "适配型号、规格与用途" }, "accessory"],
  ["自备物品", { supplies: "所需规格、数量或确认方法" }, "local"],
  ["场地条件", { site: "空间、现场设施与限制" }, "space"],
  ["工具", { tools: "工具及具体用途" }, "tool"],
  ["专业服务", { pro: "何时找哪类专业人员", questions: "询问服务方的三个问题，每行一个" }, "service"],
  ["使用与安全", { caution: "安全和保修提示", follow: "到货或首次使用后要检查什么" }],
  [
    "内部记录 · 不进入英文页面",
    {
      evidence: "商品资料版本、日期、页码或链接",
      owner: "制作人或岗位",
      reviewer: "核验人或岗位",
      locations: "发布位置及日期（可选）",
    },
  ],
];
const fields = Object.assign({}, ...groups.map((g) => g[1]));
const research = ["seed", "raw", "askEn", "source", "opportunity"];
function fresh(x, blank = false) {
  const o = {};
  for (const k of [...Object.keys(fields), ...research]) o[k] = blank ? "" : x[k] || "";
  for (const [, spec, flag] of groups) if (flag) o[flag] = !!o[Object.keys(spec)[0]];
  if (!blank)
    Object.assign(o, {
      raw: [x.phrase, x.askEn, ...x.words.split(", ").map((a) => x.seed + " " + a)].join("\n"),
      seed: x.seed + (x.id === "ice" ? ", ice maker" : ""),
      source: "拟题示例，待用真实查询或咨询记录复核。",
      evidence: `GARVEE US · 2026-12-22 · ${x.reason}\n${x.missing}`,
      opportunity: x.gap,
    });
  o.done = checks.map(() => false);
  o.stats = Array(16).fill("");
  return o;
}
const drafts = examples.map((x) => fresh(x));
let idx = 0,
  x = examples[0],
  d = drafts[0],
  mode = "page",
  choice = x.initial,
  dirty = false,
  toastTimer;
function toast(msg) {
  $("#toast").textContent = msg;
  $("#toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("#toast").hidden = true), 3200);
}
function route() {
  let page = location.hash.slice(1);
  if (!["edit", "try", "research", "ship"].includes(page)) page = "try";
  all(".page").forEach((el) => (el.hidden = el.id !== page));
  all("nav a").forEach((a) => a.setAttribute("aria-current", a.hash === "#" + page ? "page" : "false"));
  $("#context").textContent = page === "try" ? "美国站 · 商品页示例" : "草稿只在本页 · 保存 JSON 可续编";
  if (page === "ship") checklist();
  window.scrollTo(0, 0);
}
function showCase() {
  put(
    "#scenes",
    examples
      .map(
        (a, i) =>
          `<button data-scene="${i}" aria-pressed="${i === idx}"><em>0${i + 1}</em>${a.label}</button>`,
      )
      .join(""),
  );
  put(
    "#hero",
    `<div><small>${x.kicker}</small><h1>${x.headline}</h1><p>${x.intro}</p></div>${diagram(x.id)}`,
  );
  put(
    "#decide",
    `<small>01　/　模拟顾客选择</small><h2>${x.ask}</h2><div class="choices">${x.choices.map((c, i) => `<button data-choice="${i}">${c}</button>`).join("")}</div>${x.id === "ice" ? '<div class="calc"><label>杯数<input id="cups" type="number" value="72" min="0"></label> × <label>每杯冰重 (oz)<input id="ounces" type="number" value="8" min="0" step="any"></label> <output id="lb">= 36 lb</output></div>' : ""}`,
  );
  if (x.id === "ice")
    $("#decide").oninput = () => {
      let c = $("#cups").valueAsNumber,
        w = $("#ounces").valueAsNumber,
        n = (c * w) / 16,
        ok = c > 0 && w > 0 && Number.isFinite(n);
      $("#lb").textContent = ok ? "= " + Number(n.toFixed(3)) + " lb" : "待填写";
      choose(!ok ? 3 : n <= 33 ? 0 : n <= 40 ? 1 : 2);
    };
  put(
    "#basis",
    `<p>${esc(x.reason)}</p><p>${esc(x.missing)}</p><small>商品页读取于 2026-12-22 · 请复核具体变体与说明书</small>`,
  );
  choose(choice);
}
function choose(n) {
  choice = n;
  all("[data-choice]").forEach((b, i) => b.setAttribute("aria-pressed", n === i));
  const [title, body, which] = x.results[n];
  put(
    "#result",
    `<small>02　/　${which ? "继续比较" : "暂缓选款"}</small><h2>${title}</h2><p>${body}</p><a href="#edit">查看英文导购稿 ↗</a>${x.id === "ice" && n !== 3 ? '<button id="adopt">用计算结果写短答 →</button>' : ""}`,
  );
  put(
    "#cards",
    [
      [x.sku, x.name, x.spec, x.url],
      [x.altSku, x.alt, x.altSpec, x.altUrl],
    ]
      .map(
        ([sku, name, spec, url], i) =>
          `<article class="sheet ${which.includes("ab"[i]) ? "match" : ""}"><small>${sku}　·　${which.includes("ab"[i]) ? "待核对候选" : "资料对照"}</small><h3><a href="${url}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a></h3><p lang="en">${esc(spec)}</p></article>`,
      )
      .join(""),
  );
}
$("#result").onclick = (e) => {
  if (e.target.id !== "adopt") return;
  const c = $("#cups").valueAsNumber,
    w = $("#ounces").valueAsNumber,
    n = (c * w) / 16;
  if (!(c > 0 && Number.isInteger(c) && w > 0 && Number.isFinite(n))) return toast("请填写有效杯数和冰重");
  if (d.sku !== x.sku || d.altSku !== x.altSku || !d.compare)
    return toast("当前稿件的对比款已改变，请在原案例上使用计算结果");
  if (d.answer !== x.answer && !confirm("用本次计算覆盖草稿中的英文短答？")) return;
  d.answer = `For ${c} drinks at ${w} oz of ice by weight per drink, plan for about ${Number(n.toFixed(3))} lb before losses. ${n <= 33 ? "Both bins meet that figure on paper." : n <= 40 ? "A full 33 lb bin falls short. A full 40 lb bin meets that figure on paper." : "Neither a 33 lb nor a 40 lb bin alone can cover that rush."} This assumes a full bin and no refills. Allow for melting and other uses.`;
  changed();
  form();
  $('[data-mode="page"]').click();
  location.hash = "edit";
};
function switchCase(i) {
  idx = i;
  x = examples[i];
  d = drafts[i];
  choice = x.initial;
  showCase();
  fillResearch();
  form();
  checklist();
  showMetrics();
  $("#preview").scrollTop = 0;
}
$("#scenes").onclick = (e) => {
  const b = e.target.closest("button");
  if (b && idx !== +b.dataset.scene) switchCase(+b.dataset.scene);
};
$("#decide").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  let n = +b.dataset.choice;
  if (x.id === "ice") {
    $("#cups").value = ["60", "72", "90", ""][n];
    $("#ounces").value = 8;
    $("#lb").textContent = ["= 30 lb", "= 36 lb", "= 45 lb", "待填写"][n];
  }
  choose(n);
};
function tokenize() {
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/[^\p{L}\p{N}.\- ]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  const src = lines(d.raw),
    unique = [...new Set(src.map(clean).filter(Boolean))],
    seeds = d.seed
      .split(/[,，]/)
      .map(clean)
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
  const map = new Map();
  for (const line of unique) {
    let t = " " + line + " ";
    for (const s of seeds) t = t.replaceAll(" " + s + " ", " ");
    t = t
      .replace(/\b(?:for|a|and|the|do|i|my|to|on|is|can|how|does|in|will|of)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (t) map.set(t, [...(map.get(t) || []), line]);
  }
  window.phrases = [...map.entries()];
  put(
    "#tokens",
    `<p>${src.length} 条输入 · 去重后 ${unique.length} 条 · 去掉产品词与常见虚词后</p><div class="choices">${window.phrases
      .slice(0, 40)
      .map(([s], i) => `<button data-term="${i}">${esc(s)}</button>`)
      .join("")}</div><p id="original">${map.size > 40 ? "显示前 40 组，分批输入可查其余。" : ""}</p>`,
  );
  const hits = examples.filter((a) =>
    [a.seed, ...a.words.split(", ")].some((k) => unique.some((s) => s.includes(k))),
  );
  put(
    "#matches",
    `<b>本页六款中，按词命中的系列</b><p>${hits.length ? hits.map((a) => `${a.label} · ${a.sku} / ${a.altSku}`).join("<br>") : "没有命中，回商品库查别名和规格。"}</p><small>按词查找，不判定兼容</small>`,
  );
}
$("#tokens").onclick = (e) => {
  let i = e.target.dataset.term;
  if (i != null) $("#original").textContent = window.phrases[i][1].join(" · ");
};
function fillResearch() {
  research.forEach((k) => ($("#" + k).value = d[k]));
  tokenize();
  put("#request", `<p>${esc(x.reason)}</p><p>${esc(x.missing)}</p>`);
  put(
    "#gap",
    `<p>原案例可继续查 <b>${x.more}</b></p><p>对照型号、包装内容和适配条件。把无法覆盖的需求连同出处交给选品，别把共现词当成已配套商品。</p>`,
  );
  brief();
}
function brief() {
  put(
    "#media",
    `<p>选题　${esc(d.askEn)}</p><p>文章　先回答，再比较适用和排除条件。把未确认项列成给商品同事的问题。</p><p>视频与图解示范　${esc(x.media)}</p><p>给 AI 的指令　仅使用附带的已核实资料，按“用户原问 → 需要确认的条件 → 可选与排除项 → 下一步”写英文短答、三镜头脚本、图片替代文字和判断流程图。每项标来源，缺失处写待核实，禁止补造参数、测试或用户证言。示意图须标注并人工检查。</p>`,
  );
}
research.forEach(
  (k) =>
    ($("#" + k).oninput = (e) => {
      d[k] = e.target.value;
      changed();
      if (["seed", "raw"].includes(k)) tokenize();
      if (k === "askEn") brief();
    }),
);
$("#useQ").onclick = () => {
  if (!d.askEn.trim()) return toast("请填写英文问题");
  d.title = d.askEn;
  changed();
  form();
  location.hash = "edit";
};
$("#copyask").onclick = () => copy(`${x.sku} / ${x.altSku}\n${x.missing}`);
$("#brief").onclick = () => copy($("#media").innerText + "\n待核对资料：" + d.evidence);
const multi = [
  "title",
  "answer",
  "fit",
  "stop",
  "spec",
  "box",
  "altSpec",
  "branch",
  "addonSpec",
  "supplies",
  "site",
  "tools",
  "pro",
  "questions",
  "caution",
  "follow",
  "evidence",
];
function form() {
  put(
    "#fields",
    groups
      .map(
        ([name, labels, flag], i) =>
          `<details class="group" ${i === 0 ? "open" : ""}><summary>${name}${flag ? `<span>${d[flag] ? "已启用" : "未启用"}</span>` : ""}</summary><div>${flag ? `<label class="tick"><input type="checkbox" data-key="${flag}" ${d[flag] ? "checked" : ""}>显示这个区块</label>` : ""}<div ${flag && !d[flag] ? "hidden" : ""}>${Object.entries(
            labels,
          )
            .map(
              ([k, label]) =>
                `<label>${label}${multi.includes(k) ? `<textarea data-key="${k}" rows="${k === "branch" ? 6 : 3}">${esc(d[k])}</textarea>` : `<input data-key="${k}" value="${esc(d[k])}">`}</label>`,
            )
            .join("")}</div></div></details>`,
      )
      .join(""),
  );
  update();
}
function changed() {
  d.done.fill(false);
  dirty = true;
}
$("#fields").oninput = (e) => {
  const el = e.target,
    k = el.dataset.key;
  if (!k) return;
  const bool = el.type === "checkbox";
  d[k] = bool ? el.checked : el.value;
  changed();
  if (bool) {
    el.closest("label").nextElementSibling.hidden = !d[k];
    el.closest("details").querySelector("span").textContent = d[k] ? "已启用" : "未启用";
  }
  update();
};
function valid(s) {
  return /^https:\/\/www\.garvee\.com\/products\/[a-z0-9][a-z0-9_-]*(?:\?variant=\d+)?$/i.test(s.trim());
}
function problems(a) {
  let err = [];
  for (const [, labels, flag] of groups) {
    if (flag && !a[flag]) continue;
    for (const [k, label] of Object.entries(labels)) {
      let s = a[k].trim();
      if (["owner", "reviewer", "locations"].includes(k)) continue;
      let msg = "";
      if (!s) msg = "尚未填写";
      else if (/url$/i.test(k) && !valid(s)) msg = "请填美国站完整商品 URL";
      else if (
        k === "branch" &&
        lines(s).some((l) => l.split("|").length !== 2 || l.split("|").some((t) => !t.trim()))
      )
        msg = "每行都需要条件 | 下一步";
      else if (k === "questions" && lines(s).length !== 3) msg = "请分三行写问题";
      else if (
        k !== "evidence" &&
        /(?:\$\s*\d|\d\s*USD|\b(?:USD\s*\d|in stock|out of stock|sold out|discount|coupon|only \d+ left|\d+% off)|现货|特价|库存|售价)/i.test(
          s,
        )
      )
        msg = "删去价格、促销或库存表述";
      else if (["spec", "altSpec", "addonSpec"].includes(k) && s.length < 8) msg = "补充可核对的规格与条件";
      else if (k === "caution" && a.service && !/warranty/i.test(s)) msg = "请说明如何核实保修条款";
      if (msg) err.push([k, label + " · " + msg]);
    }
  }
  if (a.compare && a.url === a.altUrl) err.push(["altUrl", "主款与对比款链接相同，请核对变体"]);
  return err;
}
function fragment(a, type) {
  const topic = type === "page";
  const t = (k) => esc(a[k].trim());
  const link = (k, name) =>
    valid(a[k])
      ? `<a style="color:#164cad;text-decoration:underline" href="${t(k)}" target="_blank" rel="noopener noreferrer">${t(name)} ↗</a>`
      : t(name);
  const block = (title, body) =>
    `<div style="border-top:1px solid #d6dee8;padding:16px 0"><h3 style="font:700 17px/1.4 system-ui;margin:0 0 8px;color:#132c49">${title}</h3>${body}</div>`;
  const card = (name, url, sku, spec) =>
    `<div style="background:#eff5ff;border-radius:10px;padding:14px;margin:8px 0"><strong>${link(url, name)}</strong> · ${t(sku)}<br>${t(spec)}</div>`;
  return `<section lang="en" class="gv-setup" style="max-width:880px;margin:auto;padding:5%;font:15px/1.58 system-ui;color:#243b56;overflow-wrap:anywhere;background:white;box-sizing:border-box">
<h2 style="font:750 25px/1.2 system-ui;color:#102c54;margin:0 0 14px">${topic ? t("title") : "Before you choose " + t("name")}</h2>
${topic ? `<p>${t("answer")}</p>${block("What to measure", t("fit"))}${block("Compare the options", card("name", "url", "sku", "spec") + (a.compare ? card("alt", "altUrl", "altSku", "altSpec") : ""))}` : `<p>${t("sku")} · ${t("spec")}</p><p>${t("fit")}</p>`}
${block("When to pause", t("stop"))}
${block(
  "Check your setup",
  lines(a.branch)
    .map((l) => l.split("|"))
    .map(
      ([q, r]) =>
        `<details style="padding:8px 0"><summary style="cursor:pointer;color:#164cad;font-weight:600">${esc(q)}</summary>${esc(r)}</details>`,
    )
    .join(""),
)}
${block("Check the box before buying extras", t("box"))}
${a.accessory ? block("Matching add-on", link("addonUrl", "addon") + "<br>" + t("addonSpec")) : ""}
${a.local ? block("What else to prepare", t("supplies")) : ""}${a.space ? block("Check the site", t("site")) : ""}${a.tool ? block("Tools", t("tools")) : ""}
${
  a.service
    ? block(
        "Questions for a local professional",
        t("pro") +
          "<ul>" +
          lines(a.questions)
            .map((l) => `<li>${esc(l)}</li>`)
            .join("") +
          "</ul>Choose and contract with your own provider. These questions do not endorse any installer.",
      )
    : ""
}
${block("Before use", t("caution") + "<br>" + t("follow"))}</section>`;
}
function update() {
  const errs = problems(d);
  put("#preview", fragment(d, mode));
  put(
    "#validation",
    `<h3>${errs.length ? errs.length + " 处待填写" : "格式检查通过"}</h3>${errs.map(([k, m]) => `<button data-error="${k}">${m} →</button>`).join("")}<p>请人工复核型号、装箱单、接口、安全要求与链接。自动检查只覆盖字段和常见格式。</p>`,
  );
  $("#html").disabled = $("#copy").disabled = !!errs.length;
  $("#gotoError").hidden = !errs.length;
  $("#notice").textContent = errs.length
    ? `有 ${errs.length} 处待处理，仍可保存草稿。`
    : "可导出测试用 HTML · 商店发布前请人工核验";
}
function locate(k) {
  const el = $(`[data-key="${k}"]`);
  el.closest("details").open = true;
  el.focus();
}
$("#gotoError").onclick = $("#notice").onclick = () => {
  const e = problems(d)[0];
  if (e) locate(e[0]);
};
$("#validation").onclick = (e) => {
  if (e.target.dataset.error) locate(e.target.dataset.error);
};
all("[data-mode]").forEach(
  (el) =>
    (el.onclick = () => {
      mode = el.dataset.mode;
      all("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b === el));
      update();
      $("#preview").scrollTop = 0;
    }),
);
$("#phone").onclick = (e) => e.target.setAttribute("aria-pressed", $("#preview").classList.toggle("phone"));
function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type: type + ";charset=utf-8" })),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("已复制");
  } catch {
    const f = $("#fallback");
    f.querySelector("textarea").value = text;
    f.showModal();
    f.querySelector("textarea").select();
  }
}
$("#copy").onclick = () => copy(fragment(d, mode));
$("#html").onclick = () =>
  download(
    x.id + "-" + mode + ".html",
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
      esc(mode === "page" ? d.title : d.name) +
      "</title><body>" +
      fragment(d, mode) +
      "</body></html>",
    "text/html",
  );
$("#save").onclick = () => {
  download(
    x.id + ".json",
    JSON.stringify({ version: 1, slot: x.id, data: d }, null, 2),
    "application/json",
  );
  toast("已请求保存当前案例，请确认下载");
};
function replaceDraft(o) {
  if (!confirm("替换当前案例的编辑稿？未保存的输入将丢失。")) return;
  drafts[idx] = o;
  dirty = true;
  switchCase(idx);
}
$("#reset").onclick = () => replaceDraft(fresh(x));
$("#blank").onclick = () => replaceDraft(fresh(x, true));
$("#load").onclick = () => $("#file").click();
$("#file").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  e.target.value = "";
  try {
    if (file.size > 1000000) throw Error();
    const j = JSON.parse(await file.text()),
      o = fresh(x, true);
    if (j.version !== 1 || j.slot !== x.id) return toast("请先切换到保存时的案例，再导入对应 JSON");
    for (const k of Object.keys(o)) {
      if (k === "done") continue;
      if (k === "stats") {
        if (
          Array.isArray(j.data.stats) &&
          j.data.stats.length === 16 &&
          j.data.stats.every((s) => typeof s === "string")
        )
          o.stats = j.data.stats;
        continue;
      }
      if (typeof o[k] !== typeof j.data[k]) throw Error();
      o[k] = j.data[k];
    }
    replaceDraft(o);
  } catch {
    toast("文件格式不符，请使用工作台保存的 JSON");
  }
};
function checklist() {
  put(
    "#checks",
    checks
      .map(
        (s, i) =>
          `<label class="tick"><input type="checkbox" data-check="${i}" ${d.done[i] ? "checked" : ""}>${s}</label>`,
      )
      .join(""),
  );
  count();
}
function count() {
  $("#count").textContent =
    `${d.done.filter(Boolean).length} / ${checks.length}　人工核对 · ${d.sku || "未填型号"}`;
}
$("#checks").onchange = (e) => {
  d.done[+e.target.dataset.check] = e.target.checked;
  dirty = true;
  count();
};
$("#md").onclick = $("#review").onclick = () =>
  download(
    x.id + "-check.md",
    `# ${d.title}\n\n制作 ${d.owner || "待填"}　核验 ${d.reviewer || "待填"}\n\n需求 ${d.source}\n\n选品 ${d.opportunity}\n\n${groups
      .filter((g) => !g[2] || d[g[2]])
      .map(
        ([n, f]) =>
          "## " +
          n +
          "\n\n" +
          Object.keys(f)
            .map((k) => fields[k] + "　" + d[k])
            .join("\n\n"),
      )
      .join(
        "\n\n",
      )}\n\n## 人工核对\n${checks.map((s, i) => `- [${d.done[i] ? "x" : " "}] ${s}`).join("\n")}\n\n${problems(
      d,
    )
      .map((e) => e[1])
      .join("\n")}`,
    "text/markdown",
  );
function taskList(list) {
  return (
    list
      .map(
        ([id, stage, role, input, work, out, test, block]) =>
          `<article class="task"><small>${id} / ${stage} · ${role}</small><div><b>${work}</b><p>${input} → ${out}</p></div><div>${test}<p>${block}</p></div></article>`,
      )
      .join("") || "<p>没有匹配的任务，试试其他关键词或选择全部岗位。</p>"
  );
}
for (const role of new Set(tasks.map((t) => t[2]))) $("#role").add(new Option(role, role));
$("#query").oninput = $("#role").onchange = () =>
  put(
    "#tasks",
    taskList(
      tasks.filter(
        (t) =>
          (!$("#role").value || t[2] === $("#role").value) &&
          t.join(" ").toLowerCase().includes($("#query").value.toLowerCase().trim()),
      ),
    ),
  );
$("#query").oninput();
function docs(q = "") {
  return (
    guide
      .map(([name, pars]) => [name, pars])
      .filter((g) => g.flat().join("").toLowerCase().includes(q))
      .map(
        ([n, p]) =>
          `<details class="proof" ${q ? "open" : ""}><summary>${n}</summary>${p.map((z) => `<p>${esc(z)}</p>`).join("")}</details>`,
      )
      .join("") || "未找到相关段落"
  );
}
$("#find").oninput = () => put("#manual", docs($("#find").value.toLowerCase().trim()));
$("#find").oninput();
const metrics = [
  "配件点击会话 / 看见配件的会话",
  "主款购买会话 / 主款访问会话",
  "主配同单订单 / 主款订单",
  "错配退货订单 / 已满观察期订单",
];
function showMetrics() {
  put(
    "#metrics",
    metrics
      .map(
        (m, i) =>
          `<div class="metric"><b>${m}</b>${["前期", "本期"].map((s, j) => `<div>${s} <input aria-label="${m} ${s} 分子" type="number" min="0" placeholder="分子"> / <input aria-label="${m} ${s} 分母" type="number" min="1" placeholder="分母"></div>`).join("")}<output>待填写</output></div>`,
      )
      .join(""),
  );
  all("#metrics input").forEach((el, i) => (el.value = d.stats[i]));
  all(".metric").forEach(compute);
}
function compute(row) {
  const [a, b, c, z] = [...row.querySelectorAll("input")].map((t) => t.valueAsNumber);
  row.querySelector("output").textContent =
    ![a, b, c, z].every(Number.isInteger) || a < 0 || c < 0 || b < 1 || z < 1 || a > b || c > z
      ? "请核对计数"
      : `${((100 * a) / b).toFixed(1)}% → ${((100 * c) / z).toFixed(1)}%（${(100 * (c / z - a / b)).toFixed(1)} 个百分点）`;
}
$("#metrics").oninput = (e) => {
  d.stats = all("#metrics input").map((t) => t.value);
  dirty = true;
  compute(e.target.closest(".metric"));
};
$("#report").onclick = () =>
  download(
    x.id + "-results.md",
    `# ${d.sku} · 站内复测\n\n观察期与入口 ____\n\n` +
      metrics
        .map(
          (m, i) =>
            `${m}　${d.stats
              .slice(4 * i, 4 * i + 4)
              .map((s) => s || "未填")
              .join(" / ")}（前期分子、分母，本期分子、分母）　${all(".metric output")[i].textContent}`,
        )
        .join("\n\n") +
      "\n\n搜索查询和点击 ____\n\nAI 原问、日期、平台和引用 ____\n\n错配原句、处理与再测 ____",
    "text/markdown",
  );
$("#print").onclick = () => window.print();
window.onbeforeprint = () => {
  put(
    "#paper",
    "<h1>GARVEE · 导购试稿与执行清单</h1>" +
      examples
        .map(
          (v, i) =>
            `<h2>${v.label} · ${problems(drafts[i]).length} 处待填</h2>` + fragment(drafts[i], "page"),
        )
        .join("") +
      taskList(tasks) +
      docs(),
  );
  all("#paper details").forEach((el) => (el.open = true));
};
window.onafterprint = () => put("#paper", "");
window.onhashchange = route;
window.onbeforeunload = (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = true;
  }
};
switchCase(0);
$("main").hidden = false;
route();
