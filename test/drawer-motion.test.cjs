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

async function drawer(t, initialSize = '', { visualViewport, reducedMotion = false } = {}) {
    const { attachMotion } = await motion;
    const sizeProperty = '--h-drawer-resized-size';
    const properties = new Map([[sizeProperty, initialSize]]);
    const mask = {
        style: {},
        get clientHeight() {
            return visualViewport?.height ?? 844;
        }
    };
    const cancelAnimation = t.mock.fn();
    const panel = {
        style: {
            getPropertyValue: (name) => properties.get(name) || '',
            setProperty: (name, value) => properties.set(name, value),
            removeProperty(name) {
                properties.delete(name);
                delete this[name];
            }
        },
        get offsetHeight() {
            const size = this.style.getPropertyValue(sizeProperty);
            return size === '100%' ? mask.clientHeight : Math.min(mask.clientHeight, parseInt(size, 10) || 422);
        },
        animate: t.mock.fn(() => ({ cancel: cancelAnimation }))
    };
    const head = Object.assign(new EventTarget(), {
        closest: () => null,
        setPointerCapture() {},
        hasPointerCapture: () => false
    });
    const close = t.mock.fn();
    global.window = { visualViewport, matchMedia: () => ({ matches: reducedMotion }) };
    const stop = attachMotion({ mask, panel, head, close, fitViewport: !!visualViewport });
    t.after(() => {
        stop(true);
        delete global.window;
    });
    function pointer(type, y, time) {
        const event = Object.assign(new Event(type, { cancelable: true }), {
            button: 0, isPrimary: true, pointerId: 1, clientY: y
        });
        Object.defineProperty(event, 'timeStamp', { value: time });
        head.dispatchEvent(event);
    }
    return { panel, close, pointer, cancelAnimation };
}

for (const [name, size, startY, endY, height] of [
    ['half to taller', '', 450, 250, 622],
    ['full to shorter', '100%', 24, 224, 644]
]) {
    test(`dragging ${name} resizes the panel without moving its bottom edge`, async (t) => {
        const { panel, close, pointer } = await drawer(t, size);
        pointer('pointerdown', startY, 10);
        pointer('pointermove', endY, 100);
        assert.equal(panel.offsetHeight, height);
        assert.equal(panel.style.transform || '', '');
        pointer('pointerup', endY, 200);
        assert.equal(panel.offsetHeight, height);
        assert.equal(panel.animate.mock.calls.length, 0);
        assert.equal(close.mock.calls.length, 0);
    });
}

test('snapping to full height interpolates the height with the bottom edge anchored', async (t) => {
    const { panel, pointer } = await drawer(t);
    pointer('pointerdown', 450, 10);
    pointer('pointermove', 50, 100);
    pointer('pointerup', 50, 200);
    assert.equal(panel.offsetHeight, 844);
    assert.deepEqual(panel.animate.mock.calls[0].arguments[0], [
        { height: '822px', transform: 'none' },
        { height: '844px', transform: 'none' }
    ]);
});

for (const newHeight of [844, 480]) {
    test(`the snap settles against a changing viewport height of ${newHeight}`, async (t) => {
        const visualViewport = Object.assign(new EventTarget(), { height: 544, offsetTop: 0 });
        const { panel, pointer, cancelAnimation } = await drawer(t, '', { visualViewport });
        pointer('pointerdown', 146, 10);
        pointer('pointermove', 50, 100);
        pointer('pointerup', 50, 200);
        assert.equal(panel.animate.mock.calls[0].arguments[0][1].height, '544px');
        visualViewport.offsetTop = 10;
        visualViewport.dispatchEvent(new Event('scroll'));
        visualViewport.dispatchEvent(new Event('resize'));
        assert.equal(cancelAnimation.mock.calls.length, 0);
        visualViewport.height = newHeight;
        visualViewport.dispatchEvent(new Event('resize'));
        assert.equal(cancelAnimation.mock.calls.length, 1);
        assert.equal(panel.offsetHeight, newHeight);
    });
}

test('reduced motion settles the height without starting a snap animation', async (t) => {
    const { panel, pointer } = await drawer(t, '', { reducedMotion: true });
    pointer('pointerdown', 450, 10);
    pointer('pointermove', 50, 100);
    pointer('pointerup', 50, 200);
    assert.equal(panel.offsetHeight, 844);
    assert.equal(panel.animate.mock.calls.length, 0);
});

test('pulling below the default height still moves the panel and can dismiss it', async (t) => {
    const { panel, close, pointer } = await drawer(t);
    pointer('pointerdown', 450, 10);
    pointer('pointermove', 523, 100);
    assert.equal(panel.offsetHeight, 422);
    assert.equal(panel.style.transform, 'translateY(73px)');
    pointer('pointerup', 523, 200);
    assert.equal(close.mock.calls.length, 1);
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
