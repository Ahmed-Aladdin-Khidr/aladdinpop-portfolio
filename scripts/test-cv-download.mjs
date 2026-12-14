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
    location: { search: disabled ? '?ap_notrack=1' : '', hostname: 'localhost', protocol: 'http:', origin: 'http://localhost' },
    localStorage: store(), sessionStorage: store(), setInterval() {}, setTimeout() {},
    document: { cookie: '', addEventListener: (type, callback) => handlers[type] = callback },
    addEventListener() {},
  };
  context.window = context;
  vm.runInNewContext(script, context);
  const component = { exports: {} };
  const mockRequire = name => name === 'react' ? {
    useEffect() {}, useRef: () => ({ current: null }), useState: value => [value, () => {}],
  } : name === '@/data/cv.json' ? manifest : name === '@/lib/cv-download' ? {} : require(name);
  vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/components/CvDownload.tsx', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }
  }).outputText, { module: component, exports: component.exports, require: mockRequire, window: context, URL });
  const tree = component.exports.CvDownload({ placement: 'hero' });
  const anchor = tree.props.children.find(child => child?.type === 'a');
  // A modified click takes the native link route, but must still use the bridge.
  const click = () => anchor.props.onClick({ button: 0, ctrlKey: true });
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

// Exercise the actual response verifier with real CV bytes and Web Crypto.
const release = manifest.releases.find(r => r.version === manifest.current);
const pdf = fs.readFileSync('public' + release.href);
const helperModule = { exports: {} };
let response;
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/lib/cv-download.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS }
}).outputText, {
  exports: helperModule.exports, module: helperModule, crypto: crypto.webcrypto,
  fetch: async () => response,
});
const receive = signal => helperModule.exports.receiveVerifiedCv(release, signal || new AbortController().signal);
response = new Response(pdf, { headers: { 'content-type': 'application/pdf' } });
assert.equal((await receive()).byteLength, pdf.length);
for (const bad of [
  new Response(pdf, { status: 404, headers: { 'content-type': 'application/pdf' } }),
  new Response(pdf, { status: 206, headers: { 'content-type': 'application/pdf' } }),
  new Response(pdf, { headers: { 'content-type': 'text/html' } }),
  new Response(pdf.subarray(0, -1), { headers: { 'content-type': 'application/pdf' } }),
  new Response(Buffer.alloc(pdf.length), { headers: { 'content-type': 'application/pdf' } }),
]) {
  response = bad;
  await assert.rejects(receive());
}
let finishBody;
response = { status: 200, headers: new Headers({ 'content-type': 'application/pdf' }),
  arrayBuffer: () => new Promise(resolve => { finishBody = resolve; }) };
let received = false;
const pending = receive().then(() => { received = true; });
await new Promise(resolve => setImmediate(resolve));
assert.equal(received, false, 'headers alone must not confirm receipt');
finishBody(pdf.buffer.slice(pdf.byteOffset, pdf.byteOffset + pdf.byteLength));
await pending;
assert.equal(received, true);
const aborted = new AbortController(); aborted.abort();
response = new Response(pdf, { headers: { 'content-type': 'application/pdf' } });
await assert.rejects(receive(aborted.signal));
response = { status: 200, headers: new Headers({ 'content-type': 'application/pdf' }),
  arrayBuffer: async () => { throw new TypeError('connection interrupted'); } };
await assert.rejects(receive());
console.log('PASS: full-body receipt, hash/length validation, HTTP/MIME failures, abort and interrupted transfer');
