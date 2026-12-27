// Run after a fresh build. Report once per bilingual pair.
const rows = require('../public/search-v6.json');
const moment = require('moment-timezone');
const today = moment.tz('Asia/Singapore').startOf('day');
const groups = { expired: [], soon: [], unknown: [], later: [] };
for (const row of rows) {
  const days = moment.tz(row.expires, 'YYYY-MM-DD', 'Asia/Singapore').diff(today, 'days');
  const status = !row.expires ? 'unknown' : days < 0 ? 'expired' : days <= 7 ? 'soon' : 'later';
  groups[status].push(row);
}
for (const [state, list] of Object.entries(groups)) {
  console.log(state, list.length);
  if (process.argv.includes(state)) {
    list.sort((a,b)=>a.expires.localeCompare(b.expires));
    for (const {expires,url,title} of list) console.log(expires||'?',url,title);
  }
}
