(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var motionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = motionQuery && motionQuery.matches;
  var demoFootage = document.getElementById('demoFootage');

  function updateDemoMotion() {
    reduceMotion = motionQuery && motionQuery.matches;
    if (!demoFootage) return;
    if (reduceMotion) {
      demoFootage.pause();
    } else {
      var playback = demoFootage.play();
      if (playback) playback.catch(function (error) { console.warn('Demo footage could not play:', error); });
    }
  }
  if (motionQuery && motionQuery.addEventListener) motionQuery.addEventListener('change', updateDemoMotion);
  else if (motionQuery && motionQuery.addListener) motionQuery.addListener(updateDemoMotion);
  updateDemoMotion();

  var dict = {};
  try {
    dict = JSON.parse(document.getElementById('i18n').textContent);
  } catch (e) { /* page still works in the server-rendered language */ }

  /* ---------- language ---------- */
  var lang = root.getAttribute('lang') === 'sw' ? 'sw' : 'en';

  function t(key) {
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || key;
  }

  function applyLang(next) {
    lang = next;
    root.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html')); // trusted, server-supplied strings
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('.langswitch button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });

    var hours = document.querySelector('[data-hours-en]');
    if (hours) hours.textContent = hours.getAttribute('data-hours-' + lang);

    var wa = document.getElementById('waBtn');
    if (wa) wa.href = 'https://wa.me/' + wa.getAttribute('data-wa-number') + '?text=' + encodeURIComponent(t('whatsapp.prefill'));

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    clearErrors(); // stale validation text would be in the old language
  }

  document.querySelectorAll('.langswitch button').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      if (next === lang) return;
      document.cookie = 'lang=' + next + '; path=/; max-age=31536000; SameSite=Lax';
      applyLang(next);
    });
  });

  /* ---------- nav: transparent -> glass, plus scroll progress ---------- */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var monitor = document.getElementById('monitor');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('is-scrolled', y > 24);
    if (progress) progress.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    // gentle parallax on the hero panel (desktop only, while it is on screen)
    if (monitor && !reduceMotion && y < window.innerHeight && window.innerWidth > 980) {
      monitor.style.transform = 'translate3d(0,' + (y * -0.07).toFixed(1) + 'px,0)';
    }
    ticking = false;
  }
  onScroll();
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  function closeMenu() {
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- active section in nav + reveal on scroll ---------- */
  var navAnchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]:not(.nav__cta)'));
  var revealEls = document.querySelectorAll('[data-reveal]');

  revealEls.forEach(function (el) {
    var d = parseInt(el.getAttribute('data-d') || '0', 10);
    if (d) el.style.setProperty('--d', d * 90 + 'ms');
  });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'about', 'partners'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('contactForm');
  var status = form.querySelector('.form__status');
  var submit = form.querySelector('button[type="submit"]');

  function clearErrors() {
    form.querySelectorAll('.err').forEach(function (el) { el.textContent = ''; });
    form.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
    status.textContent = '';
    status.className = 'form__status';
  }

  function showError(field, code) {
    var holder = form.querySelector('[data-err="' + field + '"]');
    var input = form.elements[field];
    if (holder) holder.textContent = t('form.err.' + code);
    if (input) input.classList.add('is-invalid');
  }

  function validate(data) {
    var errors = {};
    if (!data.name.trim()) errors.name = 'required';
    if (!data.email.trim()) errors.email = 'required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = 'email';
    if (!data.message.trim()) errors.message = 'required';
    return errors;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    var data = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      phone: form.elements.phone.value,
      service: form.elements.service.value,
      message: form.elements.message.value,
      website: form.elements.website.value
    };

    var errors = validate(data);
    var keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach(function (k) { showError(k, errors[k]); });
      form.elements[keys[0]].focus();
      return;
    }

    submit.disabled = true;
    submit.textContent = t('form.sending');

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          return { status: res.status, body: body };
        });
      })
      .then(function (r) {
        if (r.body && r.body.ok) {
          form.reset();
          status.textContent = t('form.success');
          status.className = 'form__status is-ok';
        } else if (r.status === 400 && r.body.errors) {
          Object.keys(r.body.errors).forEach(function (k) { showError(k, r.body.errors[k]); });
        } else if (r.status === 429) {
          status.textContent = t('form.err.rate');
          status.className = 'form__status is-bad';
        } else {
          throw new Error('bad response');
        }
      })
      .catch(function () {
        status.textContent = t('form.error');
        status.className = 'form__status is-bad';
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = t('form.send');
      });
  });
})();
