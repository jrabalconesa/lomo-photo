import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['build.mjs']);
const html=fs.readFileSync('dist/index.html','utf8'),app=fs.readFileSync('dist/app.js','utf8'),manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest'));
assert.match(html,/3\.2\.1/);
assert.match(html,/id="geo-launch"/);
assert.ok(fs.existsSync('dist/engine/geometry.js'));
assert.match(html,/font-size:11px;font-weight:400/);
for(const [,p] of html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g))assert.ok(fs.existsSync('dist/'+p.split('?')[0]),p);
for(const [,p] of app.matchAll(/import\('(\.\/engine\/[^']+)'\)/g))assert.ok(fs.existsSync('dist/'+p),p);
assert.doesNotMatch(app, /['"]\/(?:engine\/|thumb\/|sw\.js|manifest\.webmanifest)/);
assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');
for(const icon of manifest.icons)assert.ok(fs.existsSync('dist/'+icon.src.split('?')[0]));
assert.equal(fs.readdirSync('dist/thumb').length,150);
assert.equal(fs.readdirSync('dist/sample').length,5);
assert.ok(app.includes("next.src=url.startsWith('/sample/')?'.'+url+'.jpg':url"));
for(const name of ['app.js','pwa.js','sw.js'])execFileSync(process.execPath,['--check','dist/'+name]);
console.log('Static Pages: version, PWA, all 150 thumbnails, 5 samples, relative paths and JS syntax OK.');

assert.ok(fs.existsSync('dist/engine/performance-worker.js'));assert.ok(fs.existsSync('dist/engine/classic-worker.js'));assert.match(app,/new Worker\('\.\/engine\/performance-worker\.js'/);assert.match(html,/crossorigin="use-credentials"/);assert.match(html,/\.\/app\.js\?v=3\.2\.1/);assert.match(app,/getRegistration\(pwaBase\(\)\.href\)/);for(const n of fs.readdirSync('dist/engine').filter(x=>x.endsWith('.js')))execFileSync(process.execPath,['--check','dist/engine/'+n]);

assert.match(app,/function pwaContext/);assert.match(app,/async function verifyGpu16/);assert.ok(fs.existsSync('dist/engine/gpu16.js'));assert.match(html,/id="copy-install-url"/);assert.match(html,/id="pwa-check"/);
