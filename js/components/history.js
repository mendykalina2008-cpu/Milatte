(function () {
  var list = document.querySelector('.history__list');
  if (!list) {
    return;
  }

  var items = list.querySelectorAll('.milestone');
  if (!items.length) {
    return;
  }

  items.forEach(function (item, index) {
    item.style.setProperty('--milestone-index', String(index));
    item.tabIndex = 0;
  });

  function setCurrent(current) {
    items.forEach(function (item) {
      var active = item === current;
      item.classList.toggle('is-current', active);
      if (active) {
        item.setAttribute('aria-current', 'true');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      setCurrent(item);
    });

    item.addEventListener('keydown', function (event) {
      var index = Array.prototype.indexOf.call(items, item);
      var nextIndex = index;

      if (event.key === 'ArrowDown') {
        nextIndex = Math.min(items.length - 1, index + 1);
      } else if (event.key === 'ArrowUp') {
        nextIndex = Math.max(0, index - 1);
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = items.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      items[nextIndex].focus();
      setCurrent(items[nextIndex]);
    });
  });

  if (!('IntersectionObserver' in window)) {
    setCurrent(items[0]);
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      var visible = entries
        .filter(function (entry) {
          return entry.isIntersecting;
        })
        .sort(function (a, b) {
          return b.intersectionRatio - a.intersectionRatio;
        });

      if (visible.length) {
        setCurrent(visible[0].target);
      }
    },
    {
      threshold: [0.45, 0.7],
      rootMargin: '-20% 0px -35% 0px',
    }
  );

  items.forEach(function (item) {
    observer.observe(item);
  });
})();
