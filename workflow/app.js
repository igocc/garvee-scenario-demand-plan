(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const data = JSON.parse(document.getElementById('workflow-data').textContent);
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let toastTimer;
  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3000);
  }
  function announce(message) { $('#live-status').textContent = message; }
  const phaseButtons = $$('.phase-btn');
  let currentPhase = 0;
  function selectPhase(index, focus = false) {
    currentPhase = Math.max(0, Math.min(data.phases.length - 1, index));
    const p = data.phases[currentPhase];
    phaseButtons.forEach((b, i) => { b.setAttribute('aria-selected', String(i === currentPhase)); b.tabIndex = i === currentPhase ? 0 : -1; });
    $('#phase-detail').setAttribute('aria-labelledby', `phase-${p.code}`);
    $('#phase-detail').innerHTML = `<div class="detail-meta"><span>${esc(p.code)} / 12 个执行阶段</span><span class="badge">${esc(p.owner)}</span></div><h3>${esc(p.title)}</h3><p class="phase-purpose">${esc(p.purpose)}</p><div class="detail-grid"><div class="detail-block"><h4>从什么开始</h4><p>${esc(p.input)}</p></div><div class="detail-block"><h4>要交出什么</h4><p>${esc(p.output)}</p></div><div class="detail-block full"><h4>具体怎么做</h4><ol>${p.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div></div><div class="gate"><strong>进入下一步的条件</strong>${esc(p.gate)}<br><span>遇到问题：${esc(p.fallback)}</span></div><div class="phase-footer"><a class="read-link" href="#chapter-${String(p.chapter).padStart(2,'0')}">阅读对应操作细节 ↗</a><button class="ghost" id="next-phase" ${currentPhase === data.phases.length - 1 ? 'disabled' : ''}>${currentPhase === data.phases.length - 1 ? '回到反馈与迭代' : '下一阶段 →'}</button></div>`;
    const next = $('#next-phase'); if (next) next.addEventListener('click', () => { selectPhase(currentPhase + 1); phaseButtons[currentPhase].focus(); });
    if (focus) phaseButtons[currentPhase].focus();
    announce(`已选择${p.code}，${p.title}`);
  }
  phaseButtons.forEach((b, i) => b.addEventListener('click', () => { selectPhase(i); const target = matchMedia('(max-width:860px)').matches ? $('#phase-detail') : $('.phase-layout'); target.scrollIntoView({block:'start'}); }));
  $('.phase-list').addEventListener('keydown', e => {
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault(); const delta = ['ArrowUp','ArrowLeft'].includes(e.key) ? -1 : 1;
    selectPhase(e.key === 'Home' ? 0 : e.key === 'End' ? data.phases.length - 1 : (currentPhase + delta + data.phases.length) % data.phases.length, true);
  });
  $$('.tabs').forEach(tabs => {
    const buttons = $$('[role="tab"]', tabs);
    function activate(button, focus) {
      buttons.forEach(b => { const active = b === button; b.setAttribute('aria-selected', String(active)); b.tabIndex = active ? 0 : -1; const panel = document.getElementById(b.getAttribute('aria-controls')); if(panel) panel.hidden = !active; });
      if (focus) button.focus();
    }
    buttons.forEach(b => b.addEventListener('click', () => activate(b, false)));
    tabs.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      const i = buttons.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault(); const n = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length-1 : (i + (e.key === 'ArrowLeft' ? -1 : 1) + buttons.length) % buttons.length;
      activate(buttons[n], true);
    });
  });
  function renderScenario() {
    const selected = $('#scenario-select').value;
    const s = data.scenarios[selected];
    $('#scenario-title').textContent = s.title;
    $('#scenario-description').textContent = s.description;
    $('#module-list').innerHTML = s.modules.map(m => `<div class="module-row ${m.on ? '' : 'inactive'}"><span class="check" aria-hidden="true">${m.on ? '✓' : '−'}</span><div><strong>${esc(m.name)}</strong><span class="module-status">${m.on ? '本例需要' : '本例不需要'}</span><p>${esc(m.why)}</p></div></div>`).join('');
    announce(`示例切换为${s.title}。仅演示模块选择方法。`);
  }
  $('#scenario-select').addEventListener('change', renderScenario);
  const chapters = $$('.chapter');
  let searchTimer;
  function filterChapters() {
    const q = $('#manual-search').value.trim().toLowerCase();
    let visible = 0;
    chapters.forEach(ch => { const match = !q || ch.textContent.toLowerCase().includes(q); ch.hidden = !match; if (match) visible++; if(q && match) ch.open = true; });
    $('#search-status').textContent = q ? `找到 ${visible} / ${chapters.length} 个相关章节` : `完整手册 · ${chapters.length} 个章节与附录`;
    $('#search-empty').hidden = visible > 0;
  }
  $('#manual-search').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(filterChapters, 120); });
  $('#clear-search').addEventListener('click', () => { $('#manual-search').value = ''; filterChapters(); $('#manual-search').focus(); });
  $('#expand-all').addEventListener('click', () => { chapters.filter(c => !c.hidden).forEach(c => {c.open = true;}); announce('已展开当前可见章节'); });
  $('#collapse-all').addEventListener('click', () => { chapters.forEach(c => {c.open = false;}); announce('已收起全部章节'); });
  function openHash() {
    let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id); if (!target) return;
    if (target.classList.contains('chapter')) {
      $('#manual-search').value = ''; filterChapters(); target.hidden = false; target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
    }
  }
  window.addEventListener('hashchange', openHash);
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#chapter-"]'); if(a && a.hash === location.hash) openHash(); });
  $('#role-filter').addEventListener('change', e => {
    const role = e.target.value; let count = 0;
    $$('#task-body tr').forEach(row => { row.hidden = role !== 'all' && !row.dataset.roles.split('|').includes(role); if(!row.hidden) count++; });
    $('#task-count').textContent = `${count} 项任务 · 状态均为待执行`;
  });
  const menuButton = $('#menu-toggle');
  menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); $('#mobile-menu').hidden = !open; });
  $$('#mobile-menu a').forEach(a => a.addEventListener('click', () => { $('#mobile-menu').hidden = true; menuButton.setAttribute('aria-expanded','false'); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if(!$('#mobile-menu').hidden){ $('#mobile-menu').hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.focus(); } }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#manual-search').scrollIntoView({block:'center'}); $('#manual-search').focus(); }
  });
  const navLinks = $$('.rail nav a');
  const observed = $$('.section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(a => { const current = a.hash === `#${entry.target.id}`; a.classList.toggle('active',current); if(current)a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); }); });
  },{rootMargin:'-15% 0px -65% 0px'});
  observed.forEach(s => observer.observe(s));
  let queued = false;
  function readingProgress() { const max = document.documentElement.scrollHeight - innerHeight; const val = max > 0 ? Math.min(100, Math.round(scrollY/max*100)) : 100; $('#reading-progress').style.width = `${val}%`; $('#reading-label').textContent = `阅读进度 ${val}%`; queued = false; }
  window.addEventListener('scroll', () => { if(!queued){ queued = true; requestAnimationFrame(readingProgress); } }, {passive:true});
  const resizeObserver = new ResizeObserver(readingProgress); resizeObserver.observe(document.body);
  let printState;
  window.addEventListener('beforeprint', () => { printState = chapters.map(c => ({open:c.open,hidden:c.hidden})); chapters.forEach(c=>{c.open=true;c.hidden=false;}); });
  window.addEventListener('afterprint', () => { if(printState) chapters.forEach((c,i)=>{c.open=printState[i].open;c.hidden=printState[i].hidden;}); });
  $('#print-guide').addEventListener('click', () => window.print());
  $('#copy-link').addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); toast('页面链接已复制'); } catch { toast('请从浏览器地址栏复制页面链接'); } });
  selectPhase(0); renderScenario(); filterChapters(); openHash(); readingProgress();
})();
