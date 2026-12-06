const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const source = readFileSync(path.join(__dirname, '../components/h-drawer/motion.js'), 'utf8');
const motion = import(`data:text/javascript,${encodeURIComponent(source)}`);

const start = { start: 422, height: 422, min: 422, max: 844, pull: 0 };
const sample = (time, y) => ({ time, y });

test('stopped drag keeps the height unless it reaches a snap point', async () => {
    const { releaseSize } = await motion;
    const samples = [sample(10, 500), sample(60, 300)];
    assert.equal(releaseSize({ ...start, height: 622, samples }, 130), '622px');
    assert.equal(releaseSize({ ...start, height: 810, samples }, 130), '100%');
    assert.equal(releaseSize({ ...start, height: 440, samples }, 130), '');
});

test('fling goes to the nearest end in the direction of motion', async () => {
    const { releaseSize } = await motion;
    assert.equal(releaseSize({ ...start, height: 482, samples: [sample(10, 500), sample(60, 440)] }, 65), '100%');
    assert.equal(releaseSize({ ...start, height: 782, samples: [sample(10, 100), sample(60, 160)] }, 65), '');
    assert.equal(releaseSize({ ...start, pull: 15, samples: [sample(10, 100), sample(30, 115)] }, 35), 'close');
});

test('slow pull closes only beyond the dismissal threshold', async () => {
    const { releaseSize } = await motion;
    const samples = [sample(10, 500), sample(60, 600)];
    assert.equal(releaseSize({ ...start, pull: 72, samples }, 130), '');
    assert.equal(releaseSize({ ...start, pull: 73, samples }, 130), 'close');
});

test('tapping a temporarily clamped drawer does not store a full-screen height', async () => {
    const { releaseSize } = await motion;
    const samples = [sample(0, 24)];
    assert.equal(releaseSize({ height: 300, min: 300, max: 300, pull: 0, samples }, 100), undefined);
    assert.equal(releaseSize({ ...start, height: 830, samples }, 100), undefined);
});

test('a downward fling from near the top takes precedence over snapping to full height', async () => {
    const { releaseSize } = await motion;
    const samples = [sample(0, 24), sample(25, 44)];
    assert.equal(releaseSize({ ...start, height: 824, samples }, 30), '');
    assert.equal(releaseSize({ ...start, height: 824, samples }, 100), '100%');
});

test('a fast drag from full height landing at the default height does not close', async () => {
    const { releaseSize } = await motion;
    const samples = [sample(0, 24), sample(80, 446)];
    assert.equal(releaseSize({ ...start, start: 844, samples }, 90), '');
    assert.equal(releaseSize({ ...start, start: 844, pull: 73, samples }, 90), 'close');
});

test('viewport listeners track both the size and offset and are released on close', async (t) => {
    const { attachMotion } = await motion;
    const viewport = new EventTarget();
    Object.assign(viewport, { height: 544, offsetTop: 20 });
    t.mock.method(viewport, 'removeEventListener');
    global.window = { visualViewport: viewport };
    t.after(() => { delete global.window; });
    const mask = { style: {} };
    const stop = attachMotion({ mask, panel: {}, fitViewport: true });
    assert.deepEqual(mask.style, { top: '20px', height: '544px', bottom: 'auto' });
    Object.assign(viewport, { height: 300, offsetTop: 12 });
    viewport.dispatchEvent(new Event('resize'));
    viewport.dispatchEvent(new Event('scroll'));
    assert.deepEqual(mask.style, { top: '12px', height: '300px', bottom: 'auto' });
    stop(true);
    assert.deepEqual(viewport.removeEventListener.mock.calls.map(({ arguments: [name] }) => name), ['resize', 'scroll']);
    viewport.height = 700;
    viewport.dispatchEvent(new Event('resize'));
    assert.equal(mask.style.height, '300px');
});
