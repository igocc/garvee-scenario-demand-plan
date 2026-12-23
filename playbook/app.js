"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const chapters = all(".chapter"),
  nav = all("nav a"),
  menu = $("#menu"),
  directory = $("#directory"),
  narrow = matchMedia("(max-width:940px)"),
  expand = $("#expand");
function toggleMenu(open) {
  directory.hidden = narrow.matches && !open;
  menu.hidden = !narrow.matches;
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "关闭 ×" : "目录 ☰";
}
menu.onclick = () => toggleMenu(directory.hidden);
narrow.addEventListener("change", () => toggleMenu(false));
toggleMenu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && narrow.matches && !directory.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
const openState = new Map();
function fold(s, on) {
  s.classList.toggle("compact", !on);
  s.querySelector(".body").hidden = !on;
  const btn = s.querySelector(".fold");
  btn.setAttribute("aria-expanded", String(on));
  btn.textContent = on ? "收起本节" : "查看做法与示例";
  expand.textContent = chapters.every((t) => !t.classList.contains("compact")) ? "速览要点" : "展开全文";
}
chapters.forEach((s) => {
  const b = document.createElement("button");
  b.className = "fold";
  const body = s.querySelector(".body");
  body.id = "body-" + s.id;
  b.setAttribute("aria-controls", body.id);
  body.before(b);
  b.onclick = () => fold(s, body.hidden);
  fold(s, true);
});
const search = $("#find");
$(".reading").hidden = false;
function filter() {
  const term = search.value.trim().toLowerCase();
  if (term && !openState.size)
    chapters.forEach((s) => openState.set(s.id, !s.classList.contains("compact")));
  for (const s of chapters) {
    s.hidden = !!term && !s.textContent.toLowerCase().includes(term);
    if (term && !s.hidden) fold(s, true);
    else if (!term && openState.has(s.id)) fold(s, openState.get(s.id));
  }
  if (!term) openState.clear();
  const n = chapters.filter((s) => !s.hidden).length;
  $("#hits").textContent = term ? (n ? `找到 ${n} 个相关章节` : "未找到，换个词试试") : "共 10 节";
  active();
}
function reset() {
  search.value = "";
  filter();
}
search.addEventListener("input", filter);
$("#clear").onclick = () => {
  reset();
  search.focus();
};
expand.hidden = false;
expand.onclick = () => {
  reset();
  let on = chapters.some((s) => s.classList.contains("compact"));
  chapters.forEach((s) => fold(s, on));
  $(".reading").scrollIntoView();
};
function jump(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  toggleMenu(false);
  if (search.value) reset();
  if (target.classList.contains("chapter")) fold(target, true);
  requestAnimationFrame(() => target.scrollIntoView());
}
all('a[href^="#"]:not([href="#download"])').forEach((a) => a.addEventListener("click", () => jump(a.hash)));
for (const link of all('a[href="#download"]')) {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    $("#workbook").click();
  });
}
window.addEventListener("hashchange", () => jump(location.hash));
function active() {
  const line = narrow.matches ? 105 : 72;
  let current = nav[0];
  for (const a of nav) {
    const s = $(a.hash);
    if (!s.hidden && s.getBoundingClientRect().top <= line) current = a;
  }
  nav.forEach((a) => {
    if (a === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", active, { passive: true });
filter();
if (location.hash) jump(location.hash);
$("#print").hidden = false;
$("#print").onclick = () => window.print();
const copy = $(".copy");
copy.hidden = false;
copy.onclick = async () => {
  const pre = $("pre");
  const m = $("#message");
  try {
    await navigator.clipboard.writeText(pre.textContent);
    m.textContent = "已复制制作简报";
  } catch {
    const selection = getSelection();
    selection.removeAllRanges();
    selection.selectAllChildren(pre);
    m.textContent = "已选中简报，请手动复制";
  }
  m.hidden = false;
  setTimeout(() => (m.hidden = true), 2600);
};
