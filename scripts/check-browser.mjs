// Start `npm run dev`, then Chrome with --remote-debugging-port=9222.
// Node 22+; native WebSocket/CDP, no browser automation dependency.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

const origin = process.env.CHECK_URL || 'http://127.0.0.1:4173/';
const browser = process.env.CHROME_DEBUG_URL || 'http://127.0.0.1:9222';
const screenshots = process.env.CHECK_SCREENSHOTS || '/tmp/sanctum-check';
const target = await (await fetch(`${browser}/json/new?about:blank`, { method: 'PUT' })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }));
const pending = new Map();
const errors = [];
let sequence = 0;
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  } else if (message.method === 'Runtime.exceptionThrown') {
    errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  const timer = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 15000);
  pending.set(id, (message) => {
    clearTimeout(timer);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  });
  socket.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description);
  return result.result.value;
};
const pause = (time) => new Promise((resolve) => setTimeout(resolve, time));
async function wait(expression) {
  for (let i = 0; i < 80; i++) {
    if (await evaluate(expression)) return;
    await pause(125);
  }
  throw new Error(`Not ready: ${expression}\n${await evaluate('document.body.innerText.slice(0,1000)')}`);
}
const click = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.click()`);
const screenshot = async (name) => {
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  await writeFile(`${screenshots}/${name}.png`, Buffer.from(data, 'base64'));
};
async function viewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
}
async function navigate(path = '') {
  await send('Page.navigate', { url: new URL(path, origin).href });
  await wait('document.querySelector("main") !== null');
}
async function noOverflow() {
  assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), 'Horizontal overflow');
}
try {
  await mkdir(screenshots, { recursive: true });
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    (() => {
    window.__wireframePixels = false;
    window.__drawCount = 0;
    const original = WebGLRenderingContext.prototype.drawArrays;
    WebGLRenderingContext.prototype.drawArrays = function(...args) {
      window.__drawCount++;
      original.apply(this, args);
      if (!window.__wireframePixels) {
        const pixels = new Uint8Array(this.drawingBufferWidth * this.drawingBufferHeight * 4);
        this.readPixels(0,0,this.drawingBufferWidth,this.drawingBufferHeight,this.RGBA,this.UNSIGNED_BYTE,pixels);
        window.__wireframePixels = pixels.some((value, i) => i % 4 !== 3 && value > 0);
      }
    };
    })();
  ` });
  await viewport(1440, 1000);
  await navigate();
  await wait('document.querySelector(".screen-output")?.innerText.includes("projects mounted")');
  assert.equal(await evaluate('document.querySelector(".wireframe-scene").dataset.renderer'), 'webgl');
  await wait('window.__wireframePixels === true');
  console.log('WebGL scene rendered visible pixels.');
  await click('button[aria-label="Pause 3D animation"]');
  await wait("document.querySelector('button[aria-label=\"Resume 3D animation\"]') !== null");
  await click('button[aria-label="Resume 3D animation"]');
  await noOverflow();
  await screenshot('entry-desktop');
  await click('.primary-button');
  await wait('document.querySelector(".linux-bar") !== null');
  assert.equal(await evaluate('document.querySelectorAll(".sanctum-window").length'), 0);
  await screenshot('desktop');
  for (const [study, label] of [['cube', 'Mesh study'], ['terrain', 'Height field'], ['orbit', 'Orbital study']]) {
    await evaluate(`Array.from(document.querySelectorAll('.render-controls button')).find(button => button.textContent.includes(${JSON.stringify(label)})).click()`);
    await wait(`document.querySelector('.desktop-render .wireframe-scene')?.dataset.study === '${study}'`);
    await screenshot(`desktop-${study}`);
  }
  await click('button[aria-label="Pause 3D animation"]');
  await pause(200);
  const pausedDraws = await evaluate('window.__drawCount');
  await pause(250);
  assert.equal(await evaluate('window.__drawCount'), pausedDraws, 'Paused scenes must not keep drawing');
  await click('button[aria-label="Resume 3D animation"]');
  await wait(`window.__drawCount > ${pausedDraws}`);
  await click('button[aria-label="Open projects"]');
  await wait('document.querySelector(".sanctum-window")?.innerText.includes("RetainOps")');
  const before = await evaluate('document.querySelector(".sanctum-window").getBoundingClientRect().toJSON()');
  const drag = { x: before.x + 110, y: before.y + 20 };
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...drag });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', ...drag, button: 'left', clickCount: 1 });
  await pause(80);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: drag.x + 45, y: drag.y + 25, button: 'left', buttons: 1 });
  await pause(80);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: drag.x + 45, y: drag.y + 25, button: 'left', clickCount: 1 });
  await wait(`document.querySelector('.sanctum-window').getBoundingClientRect().x > ${before.x + 20}`);
  await click('.sanctum-window button[aria-label^="Minimize "]');
  await wait('document.querySelectorAll(".sanctum-window").length === 0');
  await click('button[aria-label="Open projects"]');
  await wait('document.querySelector(".sanctum-window") !== null');
  await click('.sanctum-window button[aria-label^="Maximize "]');
  await wait('document.querySelector(".sanctum-window").getBoundingClientRect().width > innerWidth - 50');
  await click('.sanctum-window button[aria-label^="Restore "]');
  await viewport(900, 650);
  await wait('document.querySelector(".sanctum-window").getBoundingClientRect().right <= innerWidth');
  assert.ok(await evaluate('document.querySelector(".sanctum-window").getBoundingClientRect().bottom <= innerHeight - 30'));
  await viewport(1440, 1000);
  await screenshot('projects');
  await click('button[aria-label^="Close projects/"]');
  await click('button[aria-label="Open term"]');
  await wait("document.querySelector('input[aria-label=\"Terminal command input\"]') !== null");
  await click('input[aria-label="Terminal command input"]');
  await send('Input.insertText', { text: 'pwd' });
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await wait('document.querySelector(".terminal-app")?.innerText.includes("/home/hexx")');
  assert.ok(await evaluate('(() => { const t = document.querySelector(".terminal-app").innerText; return t.includes("❯") && t.includes("pwd"); })()'));
  await screenshot('terminal');
  await click('button[aria-label="Workspace 2"]');
  await wait('document.querySelectorAll(".sanctum-window").length === 0');
  await click('button[aria-label="Workspace 1"]');
  await wait('document.querySelector(".terminal-app") !== null');
  await click('button[aria-label="Open command palette"]');
  await wait("document.querySelector('[role=\"dialog\"]') !== null");
  assert.ok(await evaluate('document.querySelector("[role=dialog]").contains(document.activeElement)'), 'Palette focus is inside the dialog');
  assert.ok(await evaluate('document.querySelector("[inert]") !== null'), 'Background must not be keyboard-accessible while launcher is open');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
  await wait("document.querySelector('[role=\"dialog\"]') === null");
  await click('button[aria-label^="Close kitty"]');
  for (const app of ['about', 'research', 'blog', 'awards', 'btop', 'files', 'cv']) {
    await click(`button[aria-label="Open ${app}"]`);
    await wait('document.querySelector(".sanctum-window") !== null');
    await noOverflow();
    assert.ok((await evaluate('document.querySelector(".sanctum-window").innerText')).length > 100, app);
    await click('.sanctum-window button[aria-label^="Close "]');
  }
  for (const app of ['about', 'projects', 'research', 'blog', 'awards', 'term', 'btop', 'files', 'cv']) {
    await click(`button[aria-label="Open ${app}"]`);
  }
  await click('button[aria-label="Switch to tiled windows"]');
  await wait('document.querySelectorAll(".sanctum-window").length === 9');
  assert.ok(await evaluate(`Array.from(document.querySelectorAll('.sanctum-window')).every(win => {
    const r = win.getBoundingClientRect(); return r.left >= 0 && r.top >= 32 && r.right <= innerWidth + 1 && r.bottom <= innerHeight - 30;
  })`), 'All nine tiled windows must stay inside the desktop');
  await screenshot('tiled-windows');
  await evaluate(`Array.from(document.querySelectorAll('.sanctum-window button[aria-label^="Close "]')).forEach(button => button.click())`);
  await navigate('plain');
  await wait('document.querySelector("main")?.innerText.includes("Vo Hoang Thong")');
  await noOverflow();
  await screenshot('plain');
  await viewport(390, 844, true);
  await navigate();
  await wait('document.querySelector(".primary-button") !== null');
  await noOverflow();
  await screenshot('entry-mobile');
  await click('.primary-button');
  await wait('document.querySelector(".mobile-desktop") !== null');
  await evaluate("Array.from(document.querySelectorAll('.render-controls button')).find(button => button.textContent.includes('Height field')).click()");
  await wait("document.querySelector('.desktop-render .wireframe-scene')?.dataset.study === 'terrain'");
  await noOverflow();
  await screenshot('mobile-home');
  await evaluate('Array.from(document.querySelectorAll("nav button")).find(b=>b.textContent.includes("Projects"))?.click()');
  await wait('document.body.innerText.includes("RetainOps")');
  await noOverflow();
  await screenshot('mobile-projects');
  await click('button[aria-haspopup="dialog"]');
  await wait('document.querySelector(".mobile-app-menu")?.open === true');
  assert.ok(await evaluate('document.querySelector(".mobile-app-menu").contains(document.activeElement)'), 'Mobile menu traps focus');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await wait('document.querySelector(".mobile-app-menu")?.open === false');
  await click('button[aria-haspopup="dialog"]');
  await wait('document.querySelector(".mobile-app-menu")?.open === true');
  await evaluate('Array.from(document.querySelectorAll(".mobile-app-menu button")).find(button => button.textContent.includes("About /")).click()');
  await wait('document.querySelector(".mobile-app-menu")?.open === false');
  assert.ok(await evaluate('document.body.innerText.includes("Vo Hoang Thong")'));
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await navigate();
  await click('.primary-button');
  await wait('document.querySelector(".mobile-shell") !== null');
  assert.equal(await evaluate('document.querySelector(".system-transition") === null'), true);
  await viewport(1280, 800);
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const original = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(type,...args) { return type.includes('webgl') ? null : original.call(this,type,...args); }; })();` });
  await navigate();
  await wait('document.querySelector(".wireframe-scene")?.dataset.renderer === "canvas"');
  await screenshot('canvas-fallback');
  await viewport(390, 600, true);
  await navigate();
  assert.ok(await evaluate('document.documentElement.scrollHeight >= innerHeight'));
  await evaluate('window.scrollTo(0,document.documentElement.scrollHeight)');
  assert.ok(await evaluate('document.querySelector(".primary-button").getBoundingClientRect().bottom <= innerHeight + 1'), 'Entry CTA must remain reachable on short screens');
  await noOverflow();
  assert.deepEqual(errors, [], 'Browser runtime exceptions');
  console.log('Browser checks passed: CRT, three 3D studies, real Pause, boot, app windows, drag/minimize/maximize, viewport resize, nine tiled windows, terminal, workspaces, launcher, mobile dialog, plain, reduced motion, Canvas fallback.');
  console.log(`Screenshots: ${screenshots}`);
} finally {
  socket.close();
  await fetch(`${browser}/json/close/${target.id}`);
}