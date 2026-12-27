(() => {
  const panel = document.getElementById('plans');
  if (!panel) return;
  const body = panel.querySelector('.plans-body');
  const t = (zh, en) => document.documentElement.lang === 'en' ? en : zh;
  const node = (tag, text = '', cls = '') => {
    const el = document.createElement(tag);
    el.textContent = text;
    el.className = cls;
    return el;
  };
  const link = (item, text) => {
    const a = node('a', text);
    a.href = item.url;
    return a;
  };
  const periods = {1:t('月','mo'),3:t('季','quarter'),6:t('半年','6 mo'),12:t('年','yr')};
  function mount(rows) {
    const form = node('form');
    const status = node('output');
    const results = node('div','','plan-list');
    function field(name, title, choices) {
      const label = node('label',title);
      const input = node(choices ? 'select' : 'input');
      input.name = name;
      if (choices) {
        for (const [value,text] of choices) input.add(new Option(text,value));
      } else {
        input.type = 'number';
        input.min = '0';
        input.step = 'any';
        input.placeholder = t('不限','Any');
      }
      label.append(input);
      form.append(label);
      return input;
    }
    const any = ['',t('全部','All')];
    const unique = items => [...new Set(items.filter(Boolean))].sort().map(v => [v,v]);
    const currency = field('currency',t('币种','Currency'),unique(rows.map(r=>r.currency)));
    currency.value = 'USD';
    currency.selectedOptions[0].defaultSelected = true;
    const limit = field('budget',t('最高折合月价','Max monthly cost'));
    const term = field('term',t('付款周期','Billing'),[any,...Object.entries(periods).filter(([m])=>rows.some(r=>r.months===+m))]);
    const vendor = field('vendor',t('商家','Vendor'),[any,...unique(rows.map(r=>r.vendor))]);
    const cpu = field('cpu',t('最低 vCPU','Min vCPU'));
    const ram = field('ram',t('最低内存 GB','Min RAM GB'));
    const disk = field('disk',t('最低硬盘 GB','Min disk GB'));
    const traffic = field('traffic',t('最低月流量 GB','Min transfer GB'));
    const routes = r => r.route.split(' / ').map(v=>v.replace(/^AS9929$/, '9929'));
    const route = field('route',t('线路 / 端口','Route / port'),[any,...unique(rows.flatMap(routes))]);
    const validity = field('validity',t('优惠状态','Availability'),[
      ['',t('隐藏已过期','Hide expired')],['active',t('仅有效期内','Within dates')],
      ['unknown',t('待确认','Unknown')],['expired',t('已过期','Expired')],['all',t('全部','All')]]);
    const sort = field('sort',t('排序与历史','Order / history'),[['price',t('月价从低到高','Lowest monthly')],['new',t('最新收录','Newest')],['history',t('有历史记录','With history')]]);
    const reset = node('button',t('重置筛选','Reset'));
    reset.type = 'reset';
    form.append(reset);
    const note = node('p',t('精选报价，按原币种折算，1 TB 按 1000 GB 计。首期折扣、续费和库存请查原文。历史仅比较本站收录的同商家、同系列、同配置与周期报价。',
      'Selected offers in their original currencies. 1 TB = 1000 GB. Check sources for introductory rates, renewals and stock. History compares matching vendor, series, specs and billing terms on this site.'));
    body.replaceChildren(form,note,status,results);
    const monthly = r => r.history[0].price / r.months;
    function render() {
      const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Singapore'}).format(new Date());
      const state = h => !h.expires ? 'unknown' : h.expires < today ? 'expired' : 'active';
      const hits = rows.filter(r => {
        const s = state(r.history[0]);
        return r.currency===currency.value && (!vendor.value || r.vendor===vendor.value)
          && (!limit.value || monthly(r)<=+limit.value) && (!term.value || r.months===+term.value)
          && r.cpu>=+cpu.value && r.ram>=+ram.value && r.disk>=+disk.value && (r.traffic||0)>=+traffic.value
          && (!route.value || routes(r).includes(route.value))
          && (validity.value ? validity.value==='all'||s===validity.value : s!=='expired')
          && (sort.value!=='history'||r.history.length>1);
      }).sort((a,b)=>sort.value==='new' ? b.history[0].date.localeCompare(a.history[0].date) : monthly(a)-monthly(b));
      status.textContent = hits.length ? t('匹配 '+hits.length+' 项','Matches: '+hits.length) : t('暂无匹配，请调整币种或筛选条件','No matches. Try another currency or filter.');
      results.replaceChildren();
      for (const r of hits) {
        const h = r.history[0];
        const card = node('section');
        const money = n => r.currency+' '+n.toFixed(2);
        const amount = n => money(n)+' / '+periods[r.months];
        card.append(link(h,r.vendor+' · '+r.series),node('strong',amount(h.price)));
        if (r.months>1) card.append(node('small','≈ '+money(monthly(r))+' / '+periods[1]));
        card.append(node('div',r.cpu+' vCPU · '+r.ram+' GB RAM · '+r.disk+' GB '+t('硬盘','disk')));
        card.append(node('div',[r.route,r.traffic && r.traffic+' GB/'+periods[1]].filter(Boolean).join(' · ')));
        const labels = {active:t('有效至 ','Through ')+h.expires,unknown:t('有效性待确认','Validity unknown'),expired:t('已过期','Expired')};
        card.append(node('small',h.date+' · '+labels[state(h)],state(h)));
        if (r.history.length>1) {
          const history = node('details');
          const low = Math.min(...r.history.map(x=>x.price));
          const diff = h.price-r.history[1].price;
          history.append(node('summary',t('历史最低 ','Lowest ')+money(low)+' · '+t('较上次 ','Change ')+(diff>0?'+':'')+diff.toFixed(2)));
          for (const x of r.history) history.append(link(x,x.date+' · '+amount(x.price)));
          card.append(history);
        }
        results.append(card);
      }
    }
    form.oninput = render;
    form.onreset = () => queueMicrotask(render);
    form.onsubmit = e => e.preventDefault();
    panel.addEventListener('toggle',()=>{ if(panel.open) render(); });
    render();
  }
  let loaded = false;
  async function load() {
    if (!panel.open || loaded) return;
    loaded = true;
    try {
      const response = await fetch(panel.dataset.url);
      if (!response.ok) throw Error();
      mount(await response.json());
    } catch {
      loaded = false;
      body.textContent = t('加载失败，收起后重新展开重试。','Close and reopen to retry.');
    }
  }
  panel.addEventListener('toggle',load);
  load();
})();
