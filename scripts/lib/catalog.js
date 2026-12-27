'use strict';
const key = post => (post.source || "").replace(/^_posts\//, '').replace(/(?:\.en)?\.md$/, '');
function catalog(posts, data, expiry) {
  const articles = new Map(posts.map(p => [key(p), p]));
  const groups = new Map();
  for (const [id, sets] of Object.entries(data)) {
    const post = articles.get(id);
    if (!post) throw Error('Missing plan article: ' + id);
    const vendor = id.split('/')[0];
    for (const { series, route, currency, months, plans } of sets) {
      for (const { cpu, ram, disk, traffic, price } of plans) {
        if (!series || typeof route !== 'string' || !/^[A-Z]{3}$/.test(currency) ||
          ![1,3,6,12].includes(months) || ![cpu,ram,disk,price,traffic ?? 1].every(n => Number.isFinite(n) && n > 0))
          throw Error('Invalid plan: ' + id);
        const spec = { vendor, series, route, currency, months, cpu, ram, disk, traffic };
        const hash = JSON.stringify(spec);
        if (!groups.has(hash)) groups.set(hash, { ...spec, history: [] });
        const history = groups.get(hash).history;
        const date = post.date.clone().tz('Asia/Singapore').format('YYYY-MM-DD');
        if (history.some(h => h.date === date)) throw Error('Ambiguous price: ' + id);
        history.push({ date, price, expires: expiry(post), url: '/' + post.path.replace(/^[/]+/, '') });
      }
    }
  }
  return [...groups.values()].map(g => {
    g.history.sort((a,b) => b.date.localeCompare(a.date));
    return g;
  });
}
module.exports = { catalog, key };
