import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const manifest = JSON.parse(fs.readFileSync('src/data/cv.json', 'utf8'));
const mod = { exports: {} };
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/components/Gtm.tsx', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX }
}).outputText, { module: mod, exports: mod.exports, require, process });
const script = mod.exports.GtmHead().props.dangerouslySetInnerHTML.__html;
function run(disabled) {
  const handlers = {};
  const store = () => ({ getItem: () => null, setItem() {}, removeItem() {} });
  const context = {
    location: { search: disabled ? '?ap_notrack=1' : '', hostname: 'localhost', protocol: 'http:' },
    localStorage: store(), sessionStorage: store(), setInterval() {}, setTimeout() {},
    document: { cookie: '', addEventListener: (type, callback) => handlers[type] = callback },
    addEventListener() {},
  };
  context.window = context;
  vm.runInNewContext(script, context);
  const release = manifest.releases.find(r => r.version === manifest.current);
  const anchor = { href: 'http://localhost' + release.href, getAttribute: name => ({
    href: release.href, 'data-cv-version': release.version, 'data-cv-placement': 'hero'
  })[name] };
  const click = () => handlers.click?.({ target: { closest: selector => selector === 'a[data-cv-version]' ? anchor : null } });
  click();
  const events = (context.dataLayer || []).filter(e => e[0] === 'event' && e[1] === 'cv_download');
  if (disabled) { assert.equal(events.length, 0); return; }
  assert.equal(events.length, 1);
  const params = events[0][2];
  assert.equal(params.cv_version, manifest.current);
  assert.equal(params.cv_placement, 'hero');
  assert.equal(params.file_extension, 'pdf');
  const page = context.dataLayer.find(e => e[0] === 'event' && e[1] === 'page_view');
  assert.ok(params.ap_sid);
  assert.equal(params.ap_sid, page[2].ap_sid);
  assert.equal(params.ap_vid, page[2].ap_vid);
  click();
  assert.equal(context.dataLayer.filter(e => e[0] === 'event' && e[1] === 'cv_download').length, 2);
}
run(false); run(true);
for (const release of manifest.releases) {
  const bytes = fs.readFileSync('public' + release.href);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), release.sha256);
}
for (const [file, placement] of [['index.html','hero'], ['about/index.html','about']]) {
  const html = fs.readFileSync('out/' + file, 'utf8');
  assert.ok(html.includes('data-cv-placement="' + placement + '"'));
  assert.ok(html.includes('data-cv-placement="footer"'));
  assert.ok(html.includes(manifest.releases.find(r => r.version === manifest.current).href));
}
console.log('PASS: release hashes, exported links, click/session fields, repeat clicks and opt-out');
