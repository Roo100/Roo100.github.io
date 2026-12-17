import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
const page=await browser.newPage({viewport,acceptDownloads:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8765/ny-mothers-incarceration-dashboard.html');
await page.locator('#trendChart .trend-dot').first().waitFor();
assert.equal(await page.locator('#trendChart .trend-dot').count(),8);
const mean=()=>page.locator('#trendChart text').filter({hasText:'Period average:'}).textContent();
const first=await mean();await page.selectOption('#seriesSelect','known');assert.notEqual(await mean(),first);
await page.selectOption('#yearSelect','2014');assert.match(await page.locator('#kpiCards').innerText(),/1,683/);
await page.selectOption('#yearSelect','2021');assert.match(await page.locator('#kpiCards').innerText(),/920/);
const download=page.waitForEvent('download');await page.click('#downloadBtn');assert.match((await download).suggestedFilename(),/\.csv$/);
for(const link of await page.locator('a[href^="mothers-research/"]').evaluateAll(a=>a.map(x=>x.href))){assert.equal((await page.request.get(link)).status(),200);}
await page.goto('http://127.0.0.1:8765/');assert.equal(await page.locator('#incarcerated-mothers a').getAttribute('href'),'ny-mothers-incarceration-dashboard.html');
assert.deepEqual(errors,[]);await page.close();
}
}finally{await browser.close();}
