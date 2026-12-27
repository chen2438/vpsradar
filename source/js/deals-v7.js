(() => {
  const en = document.documentElement.lang === 'en';
  const lang = en ? 'en' : 'zh-CN';
  const siteDate = () => {
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const g = k => p.find(x => x.type === k).value;
    return `${g('year')}-${g('month')}-${g('day')}`;
  };

  // Safe event helper for Vercel Web Analytics + extensible CustomEvent hook
  const track = (name, data) => {
    const payload = { ...data, lang, page: location.pathname };
    try {
      window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
      window.va('event', { name, data: payload });
    } catch {}
    try { window.dispatchEvent(new CustomEvent('vpsradar:track', { detail: { name, data: payload } })); } catch {}
  };

  // 1. Enhanced lazy search (region + active-only filters + price/location/expiry badges)
  const details = document.querySelector('details.deal-search');
  const input = document.getElementById('deal-search-input');
  if (input) {
    const regionSel = document.getElementById('deal-search-region');
    const activeChk = document.getElementById('deal-search-active');
    const results = document.getElementById('deal-search-results');
    const status = document.getElementById('deal-search-status');
    let index;
    const search = async () => {
      try {
        if (!index) index = fetch(input.dataset.index).then(r => {
          if (!r.ok) throw new Error('Search unavailable');
          return r.json();
        });
        const rows = await index;
        const today = siteDate();
        const query = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
        const region = regionSel ? regionSel.value : '';
        const activeOnly = activeChk ? activeChk.checked : false;
        const filtering = query.length > 0 || Boolean(region) || activeOnly;
        const hits = filtering ? rows.filter(row => {
          if (activeOnly && (!row.expires || row.expires < today)) return false;
          if (region && !(row.tags || []).includes(region)) return false;
          if (!query.length) return true;
          const hay = [row.title, row.description, row.location, row.price, row.coupon, ...(row.tags || [])].join(' ').toLocaleLowerCase();
          return query.every(q => hay.includes(q));
        }).slice(0, 20) : [];
        results.replaceChildren(...hits.map(row => {
          const li = document.createElement('li');
          const link = document.createElement('a');
          link.href = row.url;
          link.textContent = row.title;
          li.append(link);
          const isExp = Boolean(row.expires && row.expires < today);
          const meta = document.createElement('div');
          meta.className = 'deal-search-meta';
          const badge = (text, style = '') => {
            const span = document.createElement('span');
            span.className = ('deal-search-badge ' + style).trim();
            span.textContent = text;
            meta.append(span);
          };
          if (row.price) badge(row.price, 'price');
          if (row.location) badge(row.location);
          if (!row.expires) badge(en ? 'Validity unknown' : '有效性待确认');
          else if (isExp) badge(en ? 'Expired' : '已过期', 'expired');
          else badge((en ? 'Valid through ' : '有效至 ') + row.expires);
          li.append(meta);
          return li;
        }));
        status.textContent = filtering ? (en ? `${hits.length} results (up to 20)` : `${hits.length} 条结果（最多20条）`) : '';
      } catch {
        index = null;
        status.textContent = en ? 'Search unavailable. Focus again to retry.' : '搜索暂不可用，请重新聚焦重试。';
      }
    };
    input.addEventListener('focus', search);
    input.addEventListener('input', search);
    if (regionSel) regionSel.addEventListener('change', search);
    if (activeChk) activeChk.addEventListener('change', search);
    if (details) {
      details.addEventListener('toggle', () => { if (details.open) input.focus(); });
      document.addEventListener('click', e => { if (details.open && !details.contains(e.target)) details.open = false; });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && details.open) details.open = false; });
    }
  }

  // 2. Hide-expired toggle on home/tag/category/archive lists
  const toggles = document.querySelectorAll('.hide-expired-toggle');
  if (toggles.length) {
    const key = 'vpsradar_hide_expired';
    const apply = hide => {
      let hiddenCount = 0;
      document.querySelectorAll('.recent-post-item, .article-sort-item:not(.year)').forEach(item => {
        const isExp = Boolean(item.querySelector('.deal-expired:not([hidden])'));
        item.hidden = hide && isExp;
        if (hide && isExp) hiddenCount++;
      });
      document.querySelectorAll('.deal-filter-count').forEach(el => {
        el.textContent = hide && hiddenCount ? (en ? `${hiddenCount} expired hidden` : `已隐藏 ${hiddenCount} 条过期优惠`) : '';
      });
    };
    let saved = false;
    try { saved = localStorage.getItem(key) === '1'; } catch {}
    toggles.forEach(cb => {
      cb.checked = saved;
      cb.addEventListener('change', () => {
        const v = cb.checked;
        toggles.forEach(other => { other.checked = v; });
        try { localStorage.setItem(key, v ? '1' : '0'); } catch {}
        apply(v);
      });
    });
    apply(saved);
  }

  // 3. One-click coupon copy + outbound vendor / subscribe click tracking
  document.addEventListener('click', async e => {
    const vendorLink = e.target.closest('a.deal-vendor-link');
    if (vendorLink) {
      let host = '';
      try { host = new URL(vendorLink.href).hostname; } catch {}
      track('vendor_click', { vendor: vendorLink.dataset.vendor || host, host });
      return;
    }
    const subBtn = e.target.closest('a.subscribe-btn');
    if (subBtn) {
      track('subscribe_click', { channel: subBtn.dataset.channel || 'unknown' });
      return;
    }
    const btn = e.target.closest('.deal-copy-btn');
    if (!btn) return;
    const code = btn.dataset.copy || '';
    if (!code) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch {}
      ta.remove();
    }
    if (ok) {
      track('coupon_copy', { code });
      const orig = btn.dataset.orig || btn.textContent;
      btn.dataset.orig = orig;
      btn.textContent = en ? 'Copied' : '已复制';
      btn.classList.add('copied');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1800);
    }
  });
})();
