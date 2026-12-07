const FLING_SPEED = 0.4;
const FLING_WINDOW = 80;
const PAUSE = 60;
const SNAP_DISTANCE = 40;
const DISMISS_DISTANCE = 72;
const SIZE = '--h-drawer-resized-size';

export function releaseSize({ start, height, min, max, pull, samples }, time) {
    const first = samples[0];
    const last = samples[samples.length - 1];
    const speed = time - last.time <= PAUSE && last.time > first.time
        ? (last.y - first.y) / (last.time - first.time)
        : 0;
    const flingFromDefault = speed > FLING_SPEED && start <= min + 1 && height <= min + 1;
    if (pull > DISMISS_DISTANCE || flingFromDefault) return 'close';
    if (samples.length === 1 || min === max) return undefined;
    if (speed < -FLING_SPEED) return '100%';
    if (speed > FLING_SPEED) return '';
    if (height >= max - SNAP_DISTANCE) return '100%';
    if (height <= min + SNAP_DISTANCE) return '';
    return `${height}px`;
}

export function attachMotion({ mask, panel, head, fitViewport, close }) {
    const visualViewport = fitViewport && window.visualViewport;
    let drag;
    let animation;
    let viewportHeight;

    function updateViewport() {
        const { height, offsetTop } = visualViewport;
        if (drag && Math.abs(height - drag.max) > 1) endDrag();
        if (animation && height !== viewportHeight) {
            // 吸附动画的像素终点已过期，剩余高度由已提交的尺寸和遮罩决定。
            animation.cancel();
            animation = null;
        }
        viewportHeight = height;
        mask.style.top = `${offsetTop}px`;
        mask.style.height = `${height}px`;
        mask.style.bottom = 'auto';
    }

    function startDrag(event) {
        if (drag || event.button !== 0 || event.isPrimary === false) return;
        if (event.target.closest('button, a, input, select, textarea, [role="button"], [contenteditable]')) return;

        event.preventDefault();
        if (animation) animation.cancel();
        const max = mask.clientHeight;
        const previousSize = panel.style.getPropertyValue(SIZE);
        const start = panel.offsetHeight;
        panel.style.removeProperty(SIZE);
        const min = Math.min(start, panel.offsetHeight);
        panel.style.setProperty(SIZE, previousSize);
        drag = {
            id: event.pointerId, startY: event.clientY, start, min, max, previousSize,
            height: start, pull: 0, samples: [{ time: event.timeStamp, y: event.clientY }]
        };
        head.setPointerCapture(event.pointerId);
        head.addEventListener('pointermove', moveDrag);
        head.addEventListener('pointerup', finishDrag);
        head.addEventListener('pointercancel', cancelDrag);
        head.addEventListener('lostpointercapture', cancelDrag);
    }

    function moveDrag(event) {
        if (event.pointerId !== drag.id) return;
        if (drag.samples.length === 1 && event.clientY === drag.startY) return;
        const want = drag.start - (event.clientY - drag.startY);
        drag.height = Math.max(drag.min, Math.min(drag.max, want));
        drag.pull = Math.max(0, drag.min - want);
        panel.style.setProperty(SIZE, `${drag.height}px`);
        panel.style.transform = drag.pull ? `translateY(${drag.pull}px)` : '';
        drag.samples.push({ time: event.timeStamp, y: event.clientY });
        while (drag.samples.length > 2 && event.timeStamp - drag.samples[0].time > FLING_WINDOW) {
            drag.samples.shift();
        }
    }

    function endDrag() {
        if (!drag) return;
        head.removeEventListener('pointermove', moveDrag);
        head.removeEventListener('pointerup', finishDrag);
        head.removeEventListener('pointercancel', cancelDrag);
        head.removeEventListener('lostpointercapture', cancelDrag);
        const { id, previousSize } = drag;
        drag = null;
        if (head.hasPointerCapture(id)) head.releasePointerCapture(id);
        panel.style.setProperty(SIZE, previousSize);
        panel.style.removeProperty('transform');
    }

    function cancelDrag(event) {
        if (drag && event.pointerId === drag.id) endDrag();
    }

    function finishDrag(event) {
        if (event.pointerId !== drag.id) return;
        const { height, pull } = drag;
        const size = releaseSize(drag, event.timeStamp);
        endDrag();
        if (size === undefined) return;
        if (size === 'close') {
            close();
            return;
        }
        panel.style.setProperty(SIZE, size);
        const targetHeight = panel.offsetHeight;
        if ((targetHeight !== height || pull) && panel.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            animation = panel.animate([
                { height: `${height}px`, transform: pull ? `translateY(${pull}px)` : 'none' },
                { height: `${targetHeight}px`, transform: 'none' }
            ], {
                duration: 220,
                easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
            });
        }
    }

    if (visualViewport) {
        updateViewport();
        visualViewport.addEventListener('resize', updateViewport);
        visualViewport.addEventListener('scroll', updateViewport);
    }
    if (head) head.addEventListener('pointerdown', startDrag);

    return (preserveStyles) => {
        endDrag();
        if (animation) animation.cancel();
        if (head) head.removeEventListener('pointerdown', startDrag);
        if (visualViewport) {
            visualViewport.removeEventListener('resize', updateViewport);
            visualViewport.removeEventListener('scroll', updateViewport);
            if (!preserveStyles) {
                mask.style.removeProperty('top');
                mask.style.removeProperty('height');
                mask.style.removeProperty('bottom');
            }
        }
        if (!preserveStyles) panel.style.removeProperty(SIZE);
    };
}
