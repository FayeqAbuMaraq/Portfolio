/* site.js — shared theme (light/dark) + language (AR/EN) switcher.
   Each page may define window.I18N = {key: "English text"} BEFORE loading this file.
   Elements: data-i="key"  -> innerHTML is swapped (Arabic original is kept in the HTML)
             data-ia="attr:key,attr2:key2" -> attributes are swapped
   Buttons:  #theme and #lang */
(function () {
  var d = document.documentElement;

  var EN = {
    'logo': 'Fayeq<i> Abu Maraq</i>',
    'name': 'Fayeq Abu Maraq',
    'nav.home': 'Home',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.contact': 'Contact me',
    'tt.aria': 'Toggle light / dark theme',
    'lt.aria': 'Switch to Arabic',
    'menu.open': 'Menu',
    'menu.close': 'Close',
    'foot': 'Built with love in Gaza – UCAS graduate &copy; 2026',

    /* project pages */
    'back': 'Back to gallery',
    'ov.h': 'Project overview',
    'ft.h': 'Key features',
    'shots.h': 'Project screenshots',
    'zoom': 'Zoom in',
    'shot1': 'Screenshot 1',
    'shot2': 'Screenshot 2',
    'card.h': 'Project card',
    'role.k': 'My role',
    'dur.k': 'Duration',
    'tech.k': 'Technologies used',
    'demo': 'Watch live demo',
    'code': 'View code (GitHub)',
    'cta.h': 'Looking to build a similar platform?',
    'cta.p': 'Let’s talk about your idea and turn it into a complete, real project using the latest web technologies.',
    'cta.b': 'Contact me now',

    /* contact form messages */
    'f.send': 'Send request now',
    'f.sending': 'Sending...',
    'f.ok': 'Your message was sent successfully! I will get back to you soon.',
    'f.err': 'Sorry, something went wrong while sending your message.',
    'f.net': 'Sorry, a connection error occurred.'
  };

  /* Arabic strings that JS itself writes at runtime */
  var AR = {
    'f.send': 'إرسال الطلب الآن',
    'f.sending': 'جارٍ الإرسال...',
    'f.ok': 'تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.',
    'f.err': 'عذراً! حدث خطأ أثناء إرسال رسالتك.',
    'f.net': 'عذراً! حدث خطأ في الاتصال.'
  };

  var page = window.I18N || {};
  function dict(k) { return page[k] !== undefined ? page[k] : EN[k]; }
  function lang() { return d.lang === 'en' ? 'en' : 'ar'; }
  function all(q) { return Array.prototype.slice.call(document.querySelectorAll(q)); }

  /* runtime strings for page scripts: T('f.ok') */
  window.T = function (k) { return lang() === 'en' ? (dict(k) || '') : (AR[k] || ''); };

  /* remember the original (Arabic) value of each swapped thing */
  function keep(el, key, val) {
    el._ar = el._ar || {};
    if (!(key in el._ar)) el._ar[key] = val;
    return el._ar[key];
  }

  function setLang(l) {
    d.lang = l;
    d.dir = l === 'en' ? 'ltr' : 'rtl';

    all('[data-i]').forEach(function (el) {
      var isTitle = el.tagName === 'TITLE';
      var ar = keep(el, 'h', isTitle ? el.textContent : el.innerHTML);
      var en = dict(el.getAttribute('data-i'));
      var v = (l === 'en' && en !== undefined) ? en : ar;
      if (isTitle) el.textContent = v.replace(/<[^>]+>/g, '');
      else el.innerHTML = v;
    });

    all('[data-ia]').forEach(function (el) {
      el.getAttribute('data-ia').split(',').forEach(function (p) {
        var i = p.indexOf(':');
        if (i < 0) return;
        var at = p.slice(0, i).trim(), k = p.slice(i + 1).trim();
        var ar = keep(el, 'a:' + at, el.getAttribute(at) || '');
        var en = dict(k);
        el.setAttribute(at, (l === 'en' && en !== undefined) ? en : ar);
      });
    });

    try { localStorage.setItem('lang', l); } catch (e) {}
    document.dispatchEvent(new Event('langchange'));
  }

  function setTheme(t) {
    d.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  }

  function init() {
    var tb = document.getElementById('theme');
    var lb = document.getElementById('lang');
    if (tb) tb.addEventListener('click', function () {
      setTheme(d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
    if (lb) lb.addEventListener('click', function () {
      setLang(lang() === 'en' ? 'ar' : 'en');
    });
    if (lang() === 'en') setLang('en');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
