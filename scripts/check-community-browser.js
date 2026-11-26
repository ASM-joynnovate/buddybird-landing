/* Browser integration check: evaluate on /assets/community/index.html#ko after rendering with
   prefers-reduced-motion: reduce emulated (so scroll assertions are immediate).
   Mouse events are synthetic; only native pointer capture is shimmed for dispatch.
   Real-device dragging remains a separate manual check. */
(() => {
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  assert(!document.querySelector('.swipe-nav button'), 'Selected preview still has arrows');
  const results = [];
  for (const track of document.querySelectorAll('.review-track,.story-track')) {
    const start = track.scrollLeft;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const capture = ['setPointerCapture', 'releasePointerCapture', 'hasPointerCapture'];
    // Synthetic pointer IDs are not registered with the browser pointer device.
    track.setPointerCapture = () => {};
    track.releasePointerCapture = () => {};
    track.hasPointerCapture = () => false;
    const pointer = (type, x, pointerType = 'mouse') => track.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, pointerId: 99, pointerType, button: 0,
      buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1, clientX: x
    }));
    try {
      pointer('pointerdown', 600);
      pointer('pointermove', 600 - step * .8);
      assert(track.classList.contains('is-dragging'), 'Mouse drag did not start');
      assert(track.scrollLeft > start + step * .7, 'Mouse drag did not move the lane');
      pointer('pointerup', 600 - step * .8);
      assert(!track.classList.contains('is-dragging'), 'Drag state did not end');
      assert(Math.abs(track.scrollLeft - start - step * .8) < 2, 'Release forced card alignment');
      assert(getComputedStyle(track).scrollSnapType === 'none', 'CSS still forces snapping');
      assert(!track.dispatchEvent(new MouseEvent('click', {bubbles:true,cancelable:true,detail:1})), 'Drag click was not blocked');
      pointer('pointerdown', 600);
      pointer('pointermove', 603);
      pointer('pointerup', 603);
      assert(!track.classList.contains('is-dragging'), 'Small click movement became a drag');
      let normalClickAllowed = false;
      const stopNavigation = e => { normalClickAllowed = !e.defaultPrevented; e.preventDefault(); };
      track.addEventListener('click', stopNavigation, {once:true});
      (track.querySelector('[data-story]') || track).dispatchEvent(new MouseEvent('click', {bubbles:true,cancelable:true,detail:1}));
      assert(normalClickAllowed, 'Ordinary card click was blocked');
      pointer('pointerdown', 600);
      pointer('pointermove', 500);
      pointer('pointercancel', 500);
      assert(!track.classList.contains('is-dragging'), 'Cancelled drag left stale state');
      pointer('pointerdown', 600, 'touch');
      pointer('pointermove', 500, 'touch');
      assert(!track.classList.contains('is-dragging'), 'Native touch scrolling was intercepted');
      pointer('pointerup', 500, 'touch');
      for (const key of ['Home', 'End', 'ArrowRight']) track.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));
      track.dispatchEvent(new Event('scrollend'));
      const first = track.querySelector('[data-rv],[data-story]');
      const position = first.getBoundingClientRect().left - track.getBoundingClientRect().left;
      assert(Math.abs(position - parseFloat(getComputedStyle(track).scrollPaddingLeft)) < 2, 'End-to-start loop failed');
      pointer('pointerdown', 600);
      track.dispatchEvent(new PointerEvent('pointermove', {bubbles:true,pointerId:99,pointerType:'mouse',buttons:0,clientX:450}));
      assert(!track.classList.contains('is-dragging'), 'Released mouse restarted pending drag');
      pointer('pointerdown',600);
      track.dispatchEvent(new PointerEvent('pointerleave',{pointerId:99,pointerType:'mouse'}));
      pointer('pointermove',450);
      assert(!track.classList.contains('is-dragging'), 'Uncaptured pointerleave kept drag state');
      const loopStart = track.scrollLeft;
      track.scrollLeft += step * (track.children.length / 3) + 37;
      track.dispatchEvent(new Event('scrollend'));
      assert(Math.abs(track.scrollLeft - loopStart - 37) < 2, 'Loop discarded the free-scroll offset');
      results.push({lane:track.className,drag:true,freeRelease:true,clickPreserved:true,wrap:true});
    } finally {
      capture.forEach(key => delete track[key]);
    }
  }
  return results;
})();
