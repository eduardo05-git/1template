const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const pages = ['index.html','about.html','contact.html','privacy.html','terms.html','docs.html','404.html'];
  const base = 'http://localhost:8000/';
  const browser = await chromium.launch({ headless: true });
  const viewports = [
    { name: 'desktop', opts: { viewport: { width: 1280, height: 800 }, isMobile: false } },
    { name: 'mobile', opts: { viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true } }
  ];
  const summary = [];
  const consoleLog = [];

  for (const vp of viewports) {
  const context = await browser.newContext(vp.opts);
  // make locators a bit more tolerant for slower CI/host machines
  try { context.setDefaultTimeout(20000); } catch (e) {}
    for (const p of pages) {
      const page = await context.newPage();
      page.on('console', msg => {
        consoleLog.push({ page: p, viewport: vp.name, type: msg.type(), text: msg.text() });
      });
      page.on('pageerror', err => {
        consoleLog.push({ page: p, viewport: vp.name, type: 'pageerror', text: err.message });
      });

    const url = base + p;
  const pageResult = { page: p, url, viewport: vp.name, interactions: [], errors: [] };
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 30000 });
      // also wait for network to be mostly idle to improve interaction stability
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(()=>{});
      // For mobile viewport, open the mobile menu first to reveal nav actions if they're hidden
      const mobileSel = '.mobile-menu-toggle';
      if (vp.name === 'mobile' && await page.$(mobileSel)) {
        try {
          await page.waitForSelector(mobileSel, { state: 'visible', timeout: 5000 });
          await page.click(mobileSel).catch(()=>{});
          await page.waitForTimeout(350);
          // close mobile menu
          await page.click(mobileSel).catch(()=>{});
          await page.waitForTimeout(200);
        } catch(e) { /* ignore mobile menu reveal errors here */ }
      }

      // theme toggle — wait until visible/stable before clicking
      const themeSel = '#theme-toggle, .theme-toggle';
      if (await page.$(themeSel)) {
        try {
          // try quickly to see if it's visible; skip gracefully if hidden on mobile
          await page.waitForSelector(themeSel, { state: 'visible', timeout: 1500 });
          // ensure stable (allow CSS transitions)
          await page.waitForTimeout(300);
          try { await page.click(themeSel); } catch (e) {
            // fallback: scroll into view then click
            await page.$eval(themeSel, el => el.scrollIntoView({block:'center',inline:'center'}));
            await page.waitForTimeout(250);
            await page.click(themeSel);
          }
          await page.waitForTimeout(400);
          // second toggle back if possible
          try { await page.click(themeSel); } catch (e) {}
          pageResult.interactions.push('theme-toggle toggled twice');
        } catch (e) { pageResult.interactions.push('theme-toggle skipped (hidden)') }
      }
  // mobile menu toggle — attempt only when visible (mobile viewport)
  if (vp.name === 'mobile' && await page.$('.mobile-menu-toggle')) {
        try {
          // wait for visible but tolerate that it's hidden on desktop
          await page.waitForSelector(mobileSel, { state: 'visible', timeout: 5000 });
          await page.waitForTimeout(200);
          await page.click(mobileSel);
          // wait for the menu panel to appear
          await page.waitForTimeout(400);
          await page.waitForSelector('.nav-links', { state: 'visible', timeout: 2000 }).catch(()=>{});
          // try clicking first nav link if present and visible
          const navLink = await page.$('.nav-links a');
          if (navLink) {
            try { await navLink.click(); pageResult.interactions.push('mobile menu opened and nav link clicked'); } catch(e) { pageResult.interactions.push('mobile menu opened (nav click failed)'); }
          } else pageResult.interactions.push('mobile menu opened');
          // attempt to close menu if toggle still present
          await page.waitForTimeout(200);
          await page.click(mobileSel).catch(()=>{});
        } catch (e) { pageResult.errors.push('mobile-menu: '+e.message) }
      }
      // submit hero/newsletter/contact forms where present
      const forms = [ {id:'#hero-form', email:'#hero-email'}, {id:'#newsletter-form', email:'#newsletter-email'}, {id:'#contact-form', email:'#contact-email'} ];
      for (const f of forms) {
        if (await page.$(f.id)) {
          try {
            if (f.email && await page.$(f.email)) {
              await page.fill(f.email, 'qa+test@example.com');
            } else {
              // try to find input[type=email]
              const q = await page.$(f.id + " input[type=email]");
              if (q) { await q.fill('qa+test@example.com'); }
            }
            await page.click(f.id + ' button[type=submit]').catch(async ()=>{ await page.$eval(f.id, form=>{ const btn=form.querySelector('button, input[type="submit"]'); if(btn) btn.click(); }); });
            await page.waitForTimeout(800);
            pageResult.interactions.push(`submitted ${f.id}`);
          } catch (e) { pageResult.errors.push(`form ${f.id}: `+e.message) }
        }
      }
    // take screenshot
    const shotPath = `assets/images/previews/qa-${vp.name}-${p.replace('.html','')}.png`;
    try { await page.screenshot({ path: shotPath, fullPage: true }); pageResult.screenshot = shotPath; } catch(e) { pageResult.errors.push('screenshot: '+e.message); }
    } catch (err) {
      pageResult.errors.push('navigation: '+err.message);
    }
    summary.push(pageResult);
    await page.close();
  }
    await context.close();
  }

  await browser.close();
  fs.writeFileSync('tools/qa-playwright-report.json', JSON.stringify(summary, null, 2), 'utf8');
  fs.writeFileSync('tools/qa-console.log', JSON.stringify(consoleLog, null, 2), 'utf8');
  console.log('Wrote tools/qa-playwright-report.json and tools/qa-console.log');
})();
