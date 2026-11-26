/* Shared community frame sizing and the existing language selector's globe icon. */
(() => {
  const frame = document.querySelector('#community-addition iframe');
  if (!frame) return;
  const summary = document.querySelector('#nav .lang summary');
  const globe = summary?.querySelector('svg');
  if (globe) {
    summary.setAttribute('aria-label', summary.textContent.trim());
    summary.replaceChildren(globe);
  }
  addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== location.origin) return;
    const data = event.data;
    if (!data || data.type !== 'community-height') return;
    const height = Number(data.height);
    if (Number.isFinite(height) && height >= 200 && height <= 20000) frame.style.height = Math.ceil(height) + 'px';
  });
})();
