(() => {
  const state = {
    catalog: null,
    currentDoc: null,
    searchQuery: '',
  };

  const els = {
    sidebar: document.getElementById('sidebar'),
    navTree: document.getElementById('navTree'),
    navSearch: document.getElementById('navSearch'),
    mainContent: document.getElementById('mainContent'),
    breadcrumb: document.getElementById('breadcrumb'),
    rawMdLink: document.getElementById('rawMdLink'),
    themeToggle: document.getElementById('themeToggle'),
    openSidebarBtn: document.getElementById('openSidebarBtn'),
    closeSidebarBtn: document.getElementById('closeSidebarBtn'),
    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCaption: document.getElementById('lightboxCaption'),
    lightboxClose: document.getElementById('lightboxClose'),
  };

  function resolveRelativePath(baseMdPath, relPath) {
    if (!relPath || /^(https?:|mailto:|#|data:)/.test(relPath)) return relPath;
    const baseParts = baseMdPath.split('/').slice(0, -1);
    const relParts = relPath.split('/');
    const out = [...baseParts];
    for (const part of relParts) {
      if (!part || part === '.') continue;
      if (part === '..') out.pop();
      else out.push(part);
    }
    return out.join('/');
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatAlertBlockquotes(container) {
    const map = {
      NOTE: { cls: 'alert-note', label: 'NOTE' },
      TIP: { cls: 'alert-tip', label: 'TIP' },
      IMPORTANT: { cls: 'alert-important', label: 'IMPORTANT' },
      WARNING: { cls: 'alert-warning', label: 'WARNING' },
      CAUTION: { cls: 'alert-caution', label: 'CAUTION' },
    };
    container.querySelectorAll('blockquote').forEach((bq) => {
      const firstP = bq.querySelector('p');
      if (!firstP) return;
      const html = firstP.innerHTML.trim();
      const match = html.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:<br\s*\/?>|\n)?([\s\S]*)$/i);
      if (!match) return;
      const key = match[1].toUpperCase();
      const cfg = map[key];
      bq.classList.add(cfg.cls);
      const titleDiv = document.createElement('div');
      titleDiv.className = 'alert-title';
      titleDiv.textContent = cfg.label;
      firstP.innerHTML = match[2] || '';
      if (!firstP.innerHTML.trim()) firstP.remove();
      bq.insertBefore(titleDiv, bq.firstChild);
    });
  }

  function buildSidebar() {
    const catData = state.catalog;
    if (!catData) return;
    const q = state.searchQuery.trim().toLowerCase();
    let html = `<a href="#home" class="nav-home-link ${!state.currentDoc ? 'active' : ''}">🏠 總覽與品項儀表板</a>`;

    for (const cat of catData.categories) {
      const catMatches = !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.labelZh.toLowerCase().includes(q) ||
        cat.standard.toLowerCase().includes(q);

      const items = [];
      items.push({
        type: 'link',
        label: 'FEA 邊界／載重／固定條件主頁',
        path: cat.mainPage,
        badge: cat.projects.length ? '規範' : '預留',
        badgeCls: cat.projects.length ? 'badge-ready' : 'badge-note',
      });

      for (const proj of cat.projects) {
        const projMatches = catMatches ||
          proj.name.toLowerCase().includes(q) ||
          proj.subtitle.toLowerCase().includes(q);
        const matchingVersions = proj.versions.filter((v) =>
          projMatches ||
          v.title.toLowerCase().includes(q) ||
          v.tag.toLowerCase().includes(q)
        );
        if (projMatches || matchingVersions.length) {
          items.push({ type: 'project', label: proj.name, path: proj.overview });
          for (const v of matchingVersions) {
            const bCls = v.status === 'done' ? 'badge-done' : v.status === 'planned' ? 'badge-planned' : 'badge-note';
            items.push({
              type: 'link',
              label: v.title,
              path: v.path,
              badge: v.tag,
              badgeCls: bCls,
            });
          }
        }
      }

      for (const cmp of cat.comparisons || []) {
        if (catMatches || cmp.title.toLowerCase().includes(q)) {
          items.push({
            type: 'link',
            label: cmp.title,
            path: cmp.path,
            badge: '對標',
            badgeCls: 'badge-ready',
          });
        }
      }

      if (!catMatches && items.length <= 1) continue;

      const isActiveCat = state.currentDoc && state.currentDoc.startsWith(cat.id + '/');
      const collapsedClass = (!q && !isActiveCat && cat.projects.length === 0) ? 'collapsed' : '';

      html += `<div class="nav-cat ${collapsedClass}" data-cat="${cat.id}">`;
      html += `<div class="nav-cat-header"><span>${escapeHtml(cat.name)}<span class="nav-cat-meta">${escapeHtml(cat.labelZh)}</span></span><span>${cat.projects.length ? cat.projects.length + ' 案' : '待開案'}</span></div>`;
      html += `<div class="nav-cat-body">`;
      for (const item of items) {
        if (item.type === 'project') {
          const isActive = state.currentDoc === item.path;
          html += `<a href="#doc=${encodeURIComponent(item.path)}" class="nav-project-label ${isActive ? 'active' : ''}" style="display:block">${escapeHtml(item.label)} ↗</a>`;
        } else {
          const isActive = state.currentDoc === item.path;
          html += `<a href="#doc=${encodeURIComponent(item.path)}" class="nav-link ${isActive ? 'active' : ''}"><span>${escapeHtml(item.label)}</span><span class="badge ${item.badgeCls}">${escapeHtml(item.badge)}</span></a>`;
        }
      }
      html += `</div></div>`;
    }

    els.navTree.innerHTML = html;

    els.navTree.querySelectorAll('.nav-cat-header').forEach((hdr) => {
      hdr.addEventListener('click', () => {
        hdr.parentElement.classList.toggle('collapsed');
      });
    });

    els.navTree.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        els.sidebar.classList.remove('open');
      });
    });
  }

  function renderHome() {
    const catData = state.catalog;
    state.currentDoc = null;
    els.breadcrumb.innerHTML = '<strong>總覽</strong> / 自行車零組件 FEA 品項分類';
    els.rawMdLink.href = catData.repoUrl;
    els.rawMdLink.textContent = '在 GitHub 檢視';

    let cardsHtml = '';
    for (const cat of catData.categories) {
      const badge = cat.projects.length
        ? `<span class="badge badge-done">${cat.projects.length} 個專案</span>`
        : `<span class="badge badge-note">邊界規範已就緒</span>`;

      let actions = `<a class="chip-link" href="#doc=${encodeURIComponent(cat.mainPage)}">邊界／載重／固定條件主頁</a>`;
      for (const p of cat.projects) {
        actions += `<a class="chip-link secondary" href="#doc=${encodeURIComponent(p.overview)}">${escapeHtml(p.name)}</a>`;
      }
      for (const c of cat.comparisons || []) {
        actions += `<a class="chip-link secondary" href="#doc=${encodeURIComponent(c.path)}">同條件對標</a>`;
      }

      cardsHtml += `
        <article class="cat-card">
          <div class="cat-card-top">
            <h3>${escapeHtml(cat.name)}（${escapeHtml(cat.labelZh)}）</h3>
            ${badge}
          </div>
          <div class="std">${escapeHtml(cat.standard)}</div>
          <p>${escapeHtml(cat.summary)}</p>
          <div class="cat-card-actions">${actions}</div>
        </article>`;
    }

    els.mainContent.innerHTML = `
      <section class="hero">
        <h1>${escapeHtml(catData.siteTitle)}｜${escapeHtml(catData.siteSubtitle)}</h1>
        <p>依大分類品項（Stem、Handlebar、FRAME EBIKE、Seatpost、Fork）往下按專案別與版本別收納。各品項主頁皆固定記錄 FEA 虛擬治具、固定約束、載重與受力邊界條件，確保不同版本與競品皆可同條件復現對標。</p>
        <div class="hero-pills">
          <span class="pill">Gmsh C3D10 + CalculiX ccx</span>
          <span class="pill">ISO 4210-5 / 4210-6 / 4210-9 / EN 15194</span>
          <span class="pill">品項 → 專案 → 版本 三層收納</span>
          <span class="pill">點擊報告圖檔可放大檢視</span>
        </div>
      </section>

      <div class="section-heading">
        <span>大分類品項與 FEA 邊界規範主頁</span>
      </div>
      <section class="cat-grid">${cardsHtml}</section>

      <div class="section-heading">
        <span>最新已完成分析報告</span>
      </div>
      <section class="cat-grid">
        <article class="cat-card">
          <div class="cat-card-top">
            <h3>STEM_V5 Rev.1</h3>
            <span class="badge badge-done">已完成</span>
          </div>
          <div class="std">ISO 4210-5 MTB｜0° & +30°｜10.9 & 12.9</div>
          <p>40,285 C3D10 元素組裝求解。側向剛性硬 3.6 倍、下座輕 23% 且強度過關；明確定位上臂耳座與前蓋側耳兩項 Rev.2 強化點。</p>
          <div class="cat-card-actions">
            <a class="chip-link" href="#doc=${encodeURIComponent('stem/stem-v5/rev1/STEM_V5_FEA_Report.md')}">開啟 Rev.1 報告</a>
            <a class="chip-link secondary" href="#doc=${encodeURIComponent('stem/stem-v5/rev2/README.md')}">Rev.2 待辦</a>
          </div>
        </article>
        <article class="cat-card">
          <div class="cat-card-top">
            <h3>TREK 5330566 (Charter+)</h3>
            <span class="badge badge-done">對標基準</span>
          </div>
          <div class="std">ISO 4210-5 MTB｜65,489 C3D10 元素</div>
          <p>同條件 DOE 正面對照。厚壁全包樞軸耳座表現優異（SF 3.56），但分離式窄前蓋與前置夾塊在 MTB 重載下顯著降伏。</p>
          <div class="cat-card-actions">
            <a class="chip-link" href="#doc=${encodeURIComponent('stem/trek-5330566/baseline/TREK_5330566_FEA_Report.md')}">開啟 TREK 報告</a>
            <a class="chip-link secondary" href="#doc=${encodeURIComponent('stem/comparisons/stem-v5-rev1-vs-trek-5330566/STEM_V5_vs_TREK_5330566_Comparison.md')}">雙方對比儀表板</a>
          </div>
        </article>
      </section>
    `;
    buildSidebar();
  }

  async function renderDoc(docPath) {
    state.currentDoc = docPath;
    buildSidebar();
    els.mainContent.innerHTML = `<div class="loading">載入文件：${escapeHtml(docPath)} ...</div>`;
    els.breadcrumb.innerHTML = `<a href="#home">總覽</a> / <strong>${escapeHtml(docPath)}</strong>`;
    els.rawMdLink.href = `${state.catalog.repoUrl}/blob/main/${docPath}`;
    els.rawMdLink.textContent = '在 GitHub 檢視原始 MD';

    try {
      const resp = await fetch(`./${docPath}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const mdText = await resp.text();

      const rendered = window.marked ? window.marked.parse(mdText, { gfm: true, breaks: false }) : `<pre>${escapeHtml(mdText)}</pre>`;
      els.mainContent.innerHTML = `<article class="doc-card md-body">${rendered}</article>`;
      const container = els.mainContent.querySelector('.md-body');

      formatAlertBlockquotes(container);

      // Rewrite relative images and attach lightbox
      container.querySelectorAll('img').forEach((img) => {
        const rawSrc = img.getAttribute('src');
        const resolved = resolveRelativePath(docPath, rawSrc);
        if (resolved && !/^(https?:|data:)/.test(resolved)) {
          img.setAttribute('src', `./${resolved}`);
        }
        img.addEventListener('click', () => {
          els.lightboxImg.src = img.src;
          els.lightboxImg.alt = img.alt || '';
          els.lightboxCaption.textContent = img.alt || resolved;
          els.lightbox.hidden = false;
        });
      });

      // Rewrite relative markdown links into SPA hash routes
      container.querySelectorAll('a').forEach((a) => {
        const rawHref = a.getAttribute('href');
        if (!rawHref || /^(https?:|mailto:|#)/.test(rawHref)) {
          if (/^https?:/.test(rawHref || '')) {
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener');
          }
          return;
        }
        const [pathOnly] = rawHref.split('#');
        const resolved = resolveRelativePath(docPath, pathOnly);
        if (resolved.endsWith('.md')) {
          a.setAttribute('href', `#doc=${encodeURIComponent(resolved)}`);
        } else {
          a.setAttribute('href', `./${resolved}`);
        }
      });

      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (err) {
      els.mainContent.innerHTML = `<div class="error-box">無法載入文件 <code>${escapeHtml(docPath)}</code>（${escapeHtml(err.message)}）</div>`;
    }
  }

  function route() {
    const hash = window.location.hash || '#home';
    if (hash.startsWith('#doc=')) {
      const docPath = decodeURIComponent(hash.slice(5));
      if (docPath) {
        renderDoc(docPath);
        return;
      }
    }
    renderHome();
  }

  function initTheme() {
    const saved = localStorage.getItem('fea_theme');
    if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    els.themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('fea_theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('fea_theme', 'dark');
      }
    });
  }

  async function init() {
    initTheme();

    els.openSidebarBtn.addEventListener('click', () => els.sidebar.classList.add('open'));
    els.closeSidebarBtn.addEventListener('click', () => els.sidebar.classList.remove('open'));
    els.navSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      buildSidebar();
    });

    els.lightboxClose.addEventListener('click', () => { els.lightbox.hidden = true; });
    els.lightbox.addEventListener('click', (e) => {
      if (e.target === els.lightbox) els.lightbox.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') els.lightbox.hidden = true;
    });

    try {
      const res = await fetch('./catalog.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.catalog = await res.json();
      window.addEventListener('hashchange', route);
      route();
    } catch (err) {
      els.mainContent.innerHTML = `<div class="error-box">無法讀取 catalog.json（${escapeHtml(err.message)}）</div>`;
    }
  }

  init();
})();
