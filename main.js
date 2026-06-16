/* ─────────────────────────────────────────
   PadelStudio · main.js
   ───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  /* ─────────────────────────────
     1. CUSTOM CURSOR
  ───────────────────────────── */
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');

  // Only run cursor on non-touch devices
  if (window.matchMedia('(pointer: fine)').matches && cursor) {

    document.addEventListener('mousemove', e => {
      gsap.to(cursor,     { x: e.clientX, y: e.clientY, duration: 0.08, ease: 'power2.out' });
      gsap.to(cursorRing, { x: e.clientX, y: e.clientY, duration: 0.30, ease: 'power3.out' });
    });

    const hoverTargets = document.querySelectorAll(
      'a, button, .service-card, .stat-card, .testi-card, .about-visual'
    );

    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }


  /* ─────────────────────────────
     2. NAV — STICKY TRANSFORM
  ───────────────────────────── */
  const nav = document.getElementById('nav');

  ScrollTrigger.create({
    start: 'top -60',
    onEnter:     () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  });


  /* ─────────────────────────────
     3. HERO ENTRANCE ANIMATION
  ───────────────────────────── */
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  heroTl
    // Court SVG fades in
    .to('#heroSvg', {
      opacity: 0.18,
      duration: 2,
      ease: 'power2.out'
    }, 0)
    // Each title line slides up from clip
    .to('.title-inner', {
      y: 0,
      duration: 1.1,
      stagger: 0.13,
    }, 0.15)
    // Eyebrow label
    .to('.hero-label', {
      opacity: 1,
      duration: 0.8,
    }, 0.5)
    // Hero bottom row
    .to('.hero-bottom', {
      opacity: 1,
      duration: 0.9,
    }, 0.75);


  /* ─────────────────────────────
     4. PARALLAX — HERO COURT
  ───────────────────────────── */
  gsap.to('#heroSvg', {
    yPercent: 22,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end:   'bottom top',
      scrub: true,
    },
  });


  /* ─────────────────────────────
     5. SCROLL REVEALS
  ───────────────────────────── */
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: (i % 3) * 0.07,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -36 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      }
    );
  });

  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.94 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      }
    );
  });


  /* ─────────────────────────────
     6. STAT COUNTER ANIMATION
  ───────────────────────────── */
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const end      = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix   || '';
    const isItalic = el.dataset.italic === 'true';

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate() {
            const v = Math.round(obj.val);
            el.innerHTML = isItalic
              ? `<em>${v}</em>${suffix}`
              : `${v}<em>${suffix}</em>`;
          },
        });
      },
    });
  });


  /* ─────────────────────────────
     7. MAGNETIC BUTTONS
  ───────────────────────────── */
  document.querySelectorAll('.btn, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width  / 2;
      const y = e.clientY - r.top  - r.height / 2;
      gsap.to(btn, { x: x * 0.22, y: y * 0.22, duration: 0.4, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.5)' });
    });
  });


  /* ─────────────────────────────
     8. SERVICE CARD ELASTIC SCALE
  ───────────────────────────── */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { scaleY: 1.008, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { scaleY: 1, duration: 0.45, ease: 'elastic.out(1, 0.6)' });
    });
  });


  /* ─────────────────────────────
     9. TICKER PAUSE ON HOVER
  ───────────────────────────── */
  const ticker = document.querySelector('.ticker');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
  }

  const quoteTrack = document.querySelector('.quote-track');
  if (quoteTrack) {
    quoteTrack.addEventListener('mouseenter', () => quoteTrack.style.animationPlayState = 'paused');
    quoteTrack.addEventListener('mouseleave', () => quoteTrack.style.animationPlayState = 'running');
  }


  /* ─────────────────────────────
     10. SMOOTH ANCHOR SCROLL
  ───────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = nav ? nav.offsetHeight : 0;
      gsap.to(window, {
        scrollTo: { y: target, offsetY: offset },
        duration: 1,
        ease: 'power3.inOut',
      });
    });
  });

});
