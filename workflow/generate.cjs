const fs = require("node:fs");
const vm = require("node:vm");
const { guide, tasks, columns, examples } = vm.runInNewContext(
  ["guide.js", "examples.js"].map((p) => fs.readFileSync(p, "utf8")).join("\n") +
    "\n;({guide,tasks,columns,examples})",
);
const csv = [columns, ...tasks]
  .map((row) => row.map((v) => '"' + v.replaceAll('"', '""') + '"').join(","))
  .join("\n");
fs.writeFileSync("tasks.csv", "\uFEFF" + csv + "\n");
const escape = (str) => str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const body = guide
  .map(([h, ps]) => "<h2>" + escape(h) + "</h2>" + ps.map((p) => "<p>" + escape(p) + "</p>").join(""))
  .join("\n");
const index = fs.readFileSync("index.html", "utf8");
fs.writeFileSync(
  "index.html",
  index.replace(
    /<noscript\s*>[\s\S]*?<\/noscript\s*>/,
    () =>
      '<noscript><article class="wrap sheet"><h1>场景工作台 · 操作手册</h1><p>启用 JavaScript 可试选、编辑和导出页面。<a href="tasks.csv">下载分工表</a></p>' +
      body +
      "</article></noscript>",
  ),
);
const md = guide.map(
  ([name, pars], i) =>
    `## ${i + 1}. ${name}\n\n` + pars.map((p) => (p.startsWith("[ ]") ? "- " + p : p)).join("\n\n"),
);
const links = examples
  .map((a) => `- ${a.label}　[${a.sku}](${a.url}) / [${a.altSku}](${a.altUrl})　${a.reason}`)
  .join("\n");
fs.writeFileSync(
  "handbook.md",
  "# GARVEE 场景工作台 · 操作手册\n\n[进入工作台](https://igocc.github.io/garvee-scenario-demand-plan/workflow/) · [分工表](https://igocc.github.io/garvee-scenario-demand-plan/workflow/tasks.csv)\n\n" +
    md.join("\n\n") +
    "\n\n### 美国站案例原文 · 2026-12-22\n\n" +
    links +
    "\n",
);
