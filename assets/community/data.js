/* Verified community excerpts and official posts; sources: scripts/community-sources.json. */
window.BB = {
  checked: '2026.11.25',
  channels: {
    shorts: { name: '유튜브 쇼츠', icon: 'i-shorts', url: 'https://www.youtube.com/@버디버드BuddyBird/shorts' },
    instagram: { name: '인스타그램', icon: 'i-insta', url: 'https://www.instagram.com/buddybird.xyz/' },
    blog: { name: '네이버 블로그', icon: 'i-blog', url: 'https://blog.naver.com/buddybird_official' },
    threads: { name: 'Threads', icon: 'i-threads', url: 'https://www.threads.com/@buddybird.xyz' }
  },
  stores: {
    as: { name: 'App Store', icon: 'i-apple', url: 'https://apps.apple.com/kr/app/6783652711?see-all=reviews&platform=iphone' },
    gp: { name: 'Google Play', icon: 'i-play-store', url: 'https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&hl=ko' }
  },
  /* Verified excerpts; display order: 6, 7, 9, 8, 4, 3, 5 with masked names. */
  reviews: {
    1: { store: 'as', who: '웬**', date: '7월 29일', text: '내 목소리로 가르칠 수 있어서 좋아요.' },
    2: { store: 'as', who: '폳*', date: '10월 8일', text: '앵무새와의 소통에 확실히 도움될 것 같아요 쓰기 편합니다' },
    3: { store: 'gp', who: '박**', date: '2026.10.06', text: '출근해 있는 동안에도 제 목소리로 녹음한 단어를 앵무새에게 반복해서 들려줄 수 있어서 좋아요!' },
    4: { store: 'gp', who: '이**', date: '2026.10.07', text: '전에는 얼마나 가르쳤는지 안 보였는데 리포트 기능이 생겨서 너무 좋아용' },
    5: { store: 'gp', who: 'R***', date: '2026.10.04', lang: 'en', text: 'I just started today. it seems like the perfect tool', translation: '오늘 처음 써 봤는데, 딱 필요한 도구인 것 같아요.', source: 'https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&hl=en&gl=KR' },
    6: {"store": "gp", "who": "하**", "date": "2026.10.07", "text": "2주 정도 틀어놓으니까 말 따라하기 시작하더라구요", "source": "https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&hl=ko&gl=KR"},
    7: {"store": "as", "who": "B***", "date": "2026.07.30", "text": "말을 잘 못했는데 이 앱으로 말이 좀 늘었어요!!", "source": "https://apps.apple.com/kr/app/id6783652711?see-all=reviews&platform=iphone"},
    8: {"store": "gp", "who": "S***", "date": "2026.10.29", "text": "외출 중에 앵무새 상태 볼 수 있어서 좋아요!!!", "source": "https://play.google.com/store/apps/details?id=com.joynnovate.buddybird&hl=ko&gl=KR"},
    9: {"store": "as", "who": "웬**", "date": "2026.07.29", "text": "유튭 반복재생 트는것보다 훨 낫네요~", "source": "https://apps.apple.com/kr/app/id6783652711?see-all=reviews&platform=iphone"}
  },
  /* real posts; the whole item links to the individual post. Images are local files. */
  stories: {
    shorts: { ch: 'shorts', title: '밥그릇 밖에서 먹을 걸 왜 굳이 안에서 먹을까?', url: 'https://www.youtube.com/shorts/JdEiMEwzNNQ', img: '/assets/community/shorts-1d203a04a4.jpg', w: 333, h: 500, video: true },
    instagram: { ch: 'instagram', title: '버디버드의 앵무새 소리 AI, ACK 2026 수상', url: 'https://www.instagram.com/buddybird.xyz/p/Dfbm8MsAS-7/', img: '/assets/community/instagram-c70053850d.jpg', w: 512, h: 640,
      text: '앵무새 소리 판별 AI가 ACK 2026에서 한국전자통신연구원장상을 받았어요.' },
    blog: { ch: 'blog', title: '앵무새 말 가르치기 앱, 버디버드 소개', url: 'https://blog.naver.com/buddybird_official/224432436962', img: '/assets/community/blog-c4b8c8a88f.jpg', w: 743, h: 495 },
    threads: { ch: 'threads', title: '버디버드 이벤트 당첨자를 발표했어요', url: 'https://www.threads.com/@buddybird.xyz/post/DfqyfwdDz5L', img: '/assets/community/threads-ce73fc7cb4.jpg', w: 720, h: 899 }
  }
};

(() => {
  const B = window.BB, d = document;
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  let copy, locale = 'ko', NEW = '<span class="sr-only"> (새 창)</span>';
  const sprite = `<svg width='0' height='0' style='position:absolute' aria-hidden='true'>
<symbol id='i-apple' viewBox='0 0 24 24'><path fill='currentColor' d='M12.15 6.9c-.95 0-2.42-1.08-3.96-1.04-2.04.03-3.91 1.18-4.96 3.01-2.12 3.68-.55 9.1 1.52 12.09 1.01 1.45 2.2 3.09 3.79 3.04 1.52-.07 2.09-.99 3.94-.99 1.83 0 2.35.99 3.96.95 1.64-.03 2.68-1.48 3.68-2.95 1.15-1.69 1.63-3.33 1.66-3.42-.04-.01-3.18-1.22-3.22-4.86-.03-3.04 2.48-4.49 2.6-4.56-1.43-2.09-3.63-2.32-4.39-2.38-2-.15-3.68 1.09-4.62 1.09zM15.53 3.83c.84-1.01 1.4-2.43 1.25-3.83-1.21.05-2.66.8-3.53 1.82-.78.9-1.45 2.34-1.27 3.71 1.34.1 2.71-.69 3.55-1.7'/></symbol>
<symbol id='i-play-store' viewBox='0 0 24 24'><path fill='#4285F4' d='M1.34.92a1.49 1.49 0 0 0-.11.57v21.02c0 .22.04.42.12.6l11.16-11.09z'/><path fill='#34A853' d='M13.54 10.99l3.26-3.24L3.45.2a1.47 1.47 0 0 0-.95-.18z'/><path fill='#FBBC04' d='M22.02 13.3l-3.92 2.22-3.52-3.5 3.55-3.52 3.89 2.2a1.49 1.49 0 0 1 0 2.6z'/><path fill='#EA4335' d='M13.54 13.06l-11 10.93c.3.04.61-.02.91-.18l13.32-7.54z'/></symbol>
<defs><radialGradient id="instagram-brand" cx="30%" cy="100%" r="130%"><stop offset="0" stop-color="#FFDC80"/><stop offset=".35" stop-color="#F77737"/><stop offset=".65" stop-color="#E1306C"/><stop offset="1" stop-color="#833AB4"/></radialGradient></defs><symbol id="i-insta" viewBox="0 0 24 24"><path fill="url(#instagram-brand)" stroke="none" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></symbol><symbol id="i-threads" viewBox="0 0 24 24"><path fill="#000" stroke="none" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></symbol>
<!-- Brand paths: github.com/simple-icons/simple-icons (icons/youtube.svg, icons/naver.svg). -->
<symbol id='i-shorts' viewBox='0 0 24 24'><path fill='#FF0000' stroke='none' d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'/></symbol>
<symbol id='i-blog' viewBox='0 0 24 24'><path fill='#03C75A' stroke='none' d='M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z'/></symbol>
<symbol id='i-out' viewBox='0 0 24 24'><path d='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'/></symbol>
<symbol id='i-play' viewBox='0 0 24 24'><path fill='currentColor' d='M7 4.8v14.4c0 .9 1 1.4 1.7.9l10.6-7.2c.6-.4.6-1.4 0-1.8L8.7 3.9C8 3.4 7 3.9 7 4.8z'/></symbol>
<symbol id='i-quote' viewBox='0 0 24 24'><path fill='currentColor' d='M4 18v-5.5C4 8.4 6 6 9.5 5l.7 1.8C8.3 7.6 7.4 9 7.3 11H10v7zm10 0v-5.5C14 8.4 16 6 19.5 5l.7 1.8c-1.9.8-2.8 2.2-2.9 4.2H20v7z'/></symbol>
<symbol id='i-chevron' viewBox='0 0 24 24'><path d='m9 5 7 7-7 7'/></symbol>
</svg>`;
  const icon = (id, cls = 'ic') => `<svg class='${cls}' aria-hidden='true'><use href='#${id}'/></svg>`;

  const review = id => {
    const r = B.reviews[id];
    return `<blockquote><p lang='${locale}'>${esc(copy.quote[id])}</p></blockquote><figcaption><span class='who'>${esc(r.who)}</span></figcaption>`;
  };
  const story = key => {
    const s = B.stories[key], c = B.channels[s.ch];
    return `<span class='well'><img src='${s.img}' width='${s.w}' height='${s.h}' alt='' decoding='async'>${s.video ? `<span class='playmark'>${icon('i-play', '')}</span>` : ''}</span>`
      + `<span class='body'><span class='from'>${icon(c.icon)}${c.name}</span><span class='title'>${esc(s.title)}</span>`
      + `</span>${NEW}`;
  };

  B.render = () => {
    const requested = location.hash.slice(1);
    locale = Object.hasOwn(window.BB_LOCALES, requested) ? requested : 'ko';
    copy = window.BB_LOCALES[locale];
    locale = copy.lang || locale;
    d.documentElement.lang = locale;
    d.body.classList.add('community-page');
    d.title = `${copy.reviews} · ${copy.news}`;
    d.querySelectorAll('[data-heading]').forEach(h => { h.textContent = copy[h.dataset.heading]; });
    d.querySelector('.sec').setAttribute('aria-label', `${copy.reviews} · ${copy.news}`);
    d.querySelector('.review-track').setAttribute('aria-label', copy.reviews);
    d.querySelector('.story-track').setAttribute('aria-label', copy.news);
    ['shorts', 'instagram', 'blog', 'threads'].forEach((key, i) => { B.stories[key].title = copy.titles[i]; B.channels[key].name = copy.channels[i]; });
    B.stories.instagram.text = copy.award;
    NEW = `<span class='sr-only'> (${esc(copy.newWindow)})</span>`;
    d.body.insertAdjacentHTML('afterbegin', sprite);
    // reviews: <figure class='rv' data-rv='3'>   stories: <a class='st' data-story='shorts'>
    d.querySelectorAll('[data-rv]').forEach(f => { f.dataset.store = B.reviews[f.dataset.rv].store; f.innerHTML = review(f.dataset.rv); });
    d.querySelectorAll('[data-story]').forEach(a => {
      const s = B.stories[a.dataset.story];
      a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; a.dataset.ch = s.ch; a.innerHTML = story(a.dataset.story);
    });
    d.querySelectorAll('.review-track,.story-track').forEach(track => {
      const cards = [...track.children];
      const loop = Boolean(copy);
      // Visual buffers let native touch scrolling cross either end without reversing.
      if (loop) {
        const duplicate = card => {
          const clone = card.cloneNode(true);
          clone.dataset.clone = '';
          clone.setAttribute('aria-hidden', 'true');
          clone.removeAttribute('data-rv'); clone.removeAttribute('data-story');
          [clone, ...clone.querySelectorAll('a,button,[tabindex]')].forEach(el => el.setAttribute('tabindex', '-1'));
          return clone;
        };
        track.prepend(...cards.map(duplicate));
        track.append(...cards.map(duplicate));
      }
      const allCards = [...track.children];
      let selected = 0, settleTimer, drag = null, suppressClick = false, momentum = 0;
      const stopMomentum = () => { cancelAnimationFrame(momentum); momentum = 0; };
      const offset = card => card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - (parseFloat(getComputedStyle(track).scrollPaddingLeft) || 2);
      const nearest = () => allCards.reduce((best, card, i) => Math.abs(offset(card) - track.scrollLeft) < Math.abs(offset(allCards[best]) - track.scrollLeft) ? i : best, 0);
      const current = () => nearest() % cards.length;
      const normalize = () => {
        if (!loop) return;
        const n = nearest();
        if (n < cards.length || n >= cards.length * 2) {
          const shift = offset(cards[n % cards.length]) - offset(allCards[n]);
          if (drag) drag.left += shift;
          track.scrollTo({left: track.scrollLeft + shift, behavior: 'instant'});
        }
      };
      const go = i => {
        stopMomentum();
        normalize();
        const target = allCards[cards.length + i];
        track.scrollTo({ left: offset(target), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      };
      const update = () => { selected = current(); };
      const layout = () => {
        track.scrollTo({left: offset(cards[selected]), behavior: 'instant'});
        update();
      };
      const cancelDrag = () => {
        if (!drag) return;
        const id = drag.id;
        drag = null;
        track.classList.remove('is-dragging');
        if (track.hasPointerCapture(id)) track.releasePointerCapture(id);
        stopMomentum();
      };
      // Touch keeps native scrolling; mouse drag starts only after deliberate movement.
      if (loop) {
        track.addEventListener('pointerdown', e => {
          stopMomentum();
          if (e.pointerType !== 'mouse' || e.button !== 0) return;
          normalize();
          clearTimeout(settleTimer);
          suppressClick = false;
          drag = { id: e.pointerId, x: e.clientX, left: track.scrollLeft, moved: false, lastX: e.clientX, time: e.timeStamp, velocity: 0 };
        });
        track.addEventListener('pointermove', e => {
          if (!drag || e.pointerId !== drag.id) return;
          if (!(e.buttons & 1)) { cancelDrag(); return; }
          const dx = e.clientX - drag.x;
          if (!drag.moved && Math.abs(dx) < 6) return;
          if (!drag.moved) {
            drag.moved = true;
            suppressClick = true;
            track.classList.add('is-dragging');
            track.setPointerCapture(e.pointerId);
          }
          e.preventDefault();
          const dt = Math.max(8, e.timeStamp - drag.time);
          const speed = Math.max(-2, Math.min(2, (drag.lastX - e.clientX) / dt));
          drag.velocity = dt > 100 ? speed : drag.velocity * .25 + speed * .75;
          drag.lastX = e.clientX;
          drag.time = e.timeStamp;
          track.scrollLeft = drag.left - dx;
          normalize();
        });
        const finishDrag = e => {
          if (!drag || e.pointerId !== drag.id) return;
          const moved = drag.moved;
          let velocity = e.type === 'pointerup' && e.timeStamp - drag.time < 80 ? drag.velocity : 0;
          drag = null;
          track.classList.remove('is-dragging');
          if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
          if (!moved) return;
          normalize();
          if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(velocity) < .025) return;
          let last = performance.now();
          const coast = now => {
            const dt = Math.min(now - last, 32), decay = Math.exp(-dt / 180);
            last = now;
            track.scrollLeft += velocity * 180 * (1 - decay);
            velocity *= decay;
            normalize();
            momentum = Math.abs(velocity) > .025 ? requestAnimationFrame(coast) : 0;
          };
          momentum = requestAnimationFrame(coast);
        };
        track.addEventListener('pointerleave', () => { if (drag && !drag.moved) cancelDrag(); });
        window.addEventListener('blur', cancelDrag);
        window.addEventListener('pointerup', finishDrag);
        window.addEventListener('pointercancel', finishDrag);
        track.addEventListener('lostpointercapture', finishDrag);
        track.addEventListener('dragstart', e => e.preventDefault());
        track.addEventListener('wheel', stopMomentum, { passive: true });
        track.addEventListener('click', e => {
          if (suppressClick && e.detail !== 0) {
            e.preventDefault();
            e.stopImmediatePropagation();
          }
          suppressClick = false;
        }, true);
      }
      layout();
      let lastWidth = track.clientWidth;
      new ResizeObserver(() => {
        if (track.clientWidth === lastWidth) return;
        lastWidth = track.clientWidth;
        stopMomentum();
        layout();
      }).observe(track);
      track.addEventListener('scroll', () => {
        update();
        clearTimeout(settleTimer);
        settleTimer = setTimeout(normalize, 160);
      }, { passive: true });
      track.addEventListener('scrollend', normalize);
      track.addEventListener('keydown', e => {
        if (e.target !== track) return;
        const actions = { ArrowRight: current() + 1, ArrowLeft: current() - 1, Home: 0, End: cards.length - 1 };
        if (e.key in actions) { e.preventDefault(); go(actions[e.key]); }
      });
    });
    // Size the same-origin section without an inner vertical scrollbar.
    if (parent !== window) {
      const post = () => parent.postMessage({ type: 'community-height', height: d.body.scrollHeight }, location.origin);
      new ResizeObserver(post).observe(d.body);
      addEventListener('load', post);
      if (d.fonts) d.fonts.ready.then(post);
      d.querySelectorAll('img').forEach(i => i.addEventListener('load', post));
      post();
    }
  };
})();
