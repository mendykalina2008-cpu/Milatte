(function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  var overlay = document.querySelector('.overlay');
  var links = document.querySelectorAll('.nav__link');

  if (!burger || !nav || !overlay) {
    return;
  }

  function openMenu() {
    burger.classList.add('is-active');
    nav.classList.add('is-open');
    overlay.classList.add('is-active');
    overlay.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
  }

  function closeMenu() {
    burger.classList.remove('is-active');
    nav.classList.remove('is-open');
    overlay.classList.remove('is-active');
    overlay.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
  }

  burger.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  links.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
})();
