/* Nar Seva Foundation – Global JS */

document.addEventListener('DOMContentLoaded', function () {
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  setActiveNavLink();
});

function initMobileMenu() {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('.nav-menu');
  var closeBtn = document.querySelector('.menu-close');
  if (!toggle || !menu) return;
  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
  }
  toggle.addEventListener('click', function () {
    setOpen(!menu.classList.contains('open'));
  });
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      setOpen(false);
    });
  }
  document.querySelectorAll('.nav-menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      setOpen(false);
    });
  });
}

function initScrollAnimations() {
  var els = document.querySelectorAll('.fade-in');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { observer.observe(el); });
}

function initCounters() {
  var counters = document.querySelectorAll('[data-counter]');
  counters.forEach(function (el) {
    var target = parseInt(el.getAttribute('data-counter'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 2000;
    var step = target / (duration / 16);
    var current = 0;
    function update() {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
        return;
      }
      el.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(update);
    }
    var obs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        update();
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

function setActiveNavLink() {
  var path = window.location.pathname.replace(/^\//, '').replace(/\/$/, '') || 'index';
  if (path === 'index' || path === '') path = 'index';
  document.querySelectorAll('.nav-menu a[href]').forEach(function (a) {
    var href = (a.getAttribute('href') || '').replace(/^\//, '').replace(/\/$/, '').split('#')[0];
    if (href === '' || href === 'index') href = 'index';
    if (path === href) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}
