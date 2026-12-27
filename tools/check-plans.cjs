const assert = require('node:assert/strict');
const fs = require('node:fs');
const {JSDOM} = require('jsdom');
(async () => {
  for (const prefix of ['', 'en/']) {
    const base = 'public/'+prefix;
    const rows = JSON.parse(fs.readFileSync(base+'plans-v1.json'));
    for (const row of rows) {
      for (const h of row.history) {
        assert(h.url.startsWith('/'+prefix) && !h.url.startsWith('//'));
        assert(fs.existsSync('public'+h.url+'index.html'),h.url);
      }
    }
    const {window:w} = new JSDOM(fs.readFileSync(base+'index.html'),{runScripts:'outside-only'});
    try {
      const panel = w.document.getElementById('plans');
      let calls = 0;
      w.fetch = async url => {
        assert.equal(url,'/'+prefix+'plans-v1.json');
        calls++;
        return {ok:true,json:async()=>rows};
      };
      w.eval(fs.readFileSync('public/js/plans-v1.js','utf8'));
      assert.equal(calls,0);
      panel.open = true;
      panel.dispatchEvent(new w.Event('toggle'));
      await new Promise(resolve=>setImmediate(resolve));
      const set = (key,value) => {
        const field = panel.querySelector('[name='+key+']');
        field.value=value;
        field.dispatchEvent(new w.Event('input',{bubbles:true}));
      };
      const cards = () => [...panel.querySelectorAll('section')];
      set('validity','all');
      set('route','9929');
      set('ram',4);
      set('budget',23);
      assert(cards().some(c=>c.textContent.includes('22.39')));
      set('route','');
      set('ram','');
      set('sort','history');
      assert(cards().some(c=>c.textContent.includes('15.98')));
      set('sort','price');
      set('validity','expired');
      assert(cards().some(c=>c.textContent.includes('hostnamaste')));
      assert(cards().every(c=>c.querySelector('.expired')));
      assert.equal(calls,1);
    } finally { w.close(); }
  }
  console.log('Plan filters, lazy loading, history and localized sources passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
