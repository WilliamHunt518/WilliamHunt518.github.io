const { chromium } = require('playwright');
const hide = s => String(s).replace(/AIza[\w-]{20,}/g, 'KEY').replace(/key=[^&\s]+/g, 'key=KEY');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  async function run(name, url, prep) {
    const ctx = await b.newContext({ viewport: { width: 1400, height: 850 } });
    const p = await ctx.newPage();
    const logs = new Set(), net = {}; let loads = 0;
    p.on('console', m => { if (/google|maps|quota|limit|referer/i.test(m.text())) logs.add(hide(m.text()).slice(0, 500)); });
    p.on('framenavigated', f => { if (f === p.mainFrame()) loads++; });
    p.on('response', r => { const u = r.url(); if (/googleapis|gstatic|google\.com/.test(u)) { const x = new URL(u); const k = r.status() + ' ' + x.host + x.pathname.split('/').slice(0, 4).join('/'); net[k] = (net[k] || 0) + 1; } });
    try {
      if (prep) await prep(p);
      await p.goto(url, { waitUntil: 'load', timeout: 60000 });
      await p.waitForTimeout(20000);
      const s = await p.evaluate(() => ({ url: location.href, referrerPolicy: (document.querySelector('meta[name=referrer]') || {}).content || null,
        keyPresent: !!window.HARIS_MAPS_KEY && !window.HARIS_MAPS_KEY.includes('%'), refused: window.HARIS_MAPS_KEY_REFUSED,
        note: (document.querySelector('.mg-nokey-note') || {}).textContent || null,
        err: (document.querySelector('.gm-err-message, .gm-err-title') || {}).textContent || null,
        gmStyle: !!document.querySelector('.gm-style'), tiles: document.querySelectorAll('.gm-style img[src*="googleapis"], .gm-style img[src*="google.com"]').length }));
      console.log('\n=== ' + name + '\n' + JSON.stringify(s, null, 1));
    } catch (e) { console.log('\n=== ' + name + ' FAILED ' + hide(e.message)); }
    console.log('page loads:', loads, '\nconsole:', [...logs].join('\n  ') || 'none', '\nnetwork:', JSON.stringify(net, null, 1));
    await p.screenshot({ path: name + '.jpg', type: 'jpeg', quality: 70 }).catch(() => {});
    await ctx.close();
  }
  await run('new-replay', 'https://harismoongazer.uk/app/sandbox.html?replay=scouting');
  await run('new-app', 'https://harismoongazer.uk/app/');
  // An address the key was never set up for: tells whether the key is restricted at all.
  const html = await (await fetch('https://harismoongazer.uk/app/sandbox.html')).text();
  const key = (html.match(/HARIS_MAPS_KEY = "([^"]*)"/) || [])[1] || '';
  console.log('\nkey filled in on published page:', key.startsWith('AIza'));
  await run('unrelated-address', 'https://example.com/maptest', p => p.route('https://example.com/**', r => r.fulfill({ contentType: 'text/html',
    body: `<div id=m style="width:900px;height:600px"></div><script>window.HARIS_MAPS_KEY="x";window.gm_authFailure=()=>console.log("google maps gm_authFailure");function go(){new google.maps.Map(m,{center:{lat:50.93,lng:-1.4},zoom:15})}</script><script async src="https://maps.googleapis.com/maps/api/js?key=${key}&callback=go"></script>` })));
  await b.close();
})();
