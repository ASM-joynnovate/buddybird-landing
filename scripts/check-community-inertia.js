/* Evaluate on rendered /assets/community/index.html#ko with reduced-motion: no-preference.
   Synthetic pointers, capture shim and a controlled RAF clock make this check
   independent of browser background-tab throttling. */
(() => {
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  assert(!matchMedia('(prefers-reduced-motion: reduce)').matches, 'Disable reduced-motion for this check');
  const originalRAF = window.requestAnimationFrame, originalCancel = window.cancelAnimationFrame;
  let clock = performance.now(), id = 0;
  const queue = new Map(), results = [];
  window.requestAnimationFrame = callback => { queue.set(++id, callback); return id; };
  window.cancelAnimationFrame = token => queue.delete(token);
  const advance = count => {
    for (let i = 0; i < count; i++) {
      clock += 16;
      const callbacks = [...queue.values()];
      queue.clear();
      callbacks.forEach(callback => callback(clock));
    }
  };
  try {
    for (const track of document.querySelectorAll('.review-track,.story-track')) {
      track.setPointerCapture = () => {};
      track.hasPointerCapture = () => false;
      const send = (type, x) => {
        const event = new PointerEvent(type, {pointerId:99,pointerType:'mouse',button:0,buttons:type==='pointerup'?0:1,clientX:x,bubbles:true,cancelable:true});
        Object.defineProperty(event, 'timeStamp', {value:clock});
        track.dispatchEvent(event);
      };
      try {
        send('pointerdown',600); advance(1); send('pointermove',560);
        advance(1); send('pointermove',520); send('pointerup',520);
        const released = track.scrollLeft;
        advance(8);
        assert(track.scrollLeft > released + 10, 'No release momentum');
        advance(90);
        const settled = track.scrollLeft;
        advance(10);
        assert(Math.abs(track.scrollLeft - settled) < 2, 'Momentum did not settle');
        send('pointerdown',600); advance(1); send('pointermove',560); send('pointerup',560);
        advance(4); send('pointerdown',600);
        const caught = track.scrollLeft;
        advance(10);
        assert(Math.abs(track.scrollLeft - caught) < 2, 'Re-grab did not stop inertia');
        send('pointerup',600);
        send('pointerdown',600); advance(1); send('pointermove',560); advance(8); send('pointerup',560);
        const held = track.scrollLeft;
        advance(10);
        assert(Math.abs(track.scrollLeft - held) < 2, 'Holding still added momentum');
        results.push({lane:track.className,coasts:true,settles:true,regrabStops:true,holdStops:true});
      } finally {
        delete track.setPointerCapture;
        delete track.hasPointerCapture;
      }
    }
    return results;
  } finally {
    window.requestAnimationFrame = originalRAF;
    window.cancelAnimationFrame = originalCancel;
  }
})();
