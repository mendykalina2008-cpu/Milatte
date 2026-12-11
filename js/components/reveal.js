(function () {
  var items = document.querySelectorAll(
    '.feature, .article-card, .traditions__media, .traditions__content, .newsletter__inner, .value, .milestone, .farmer-card, .pasture__media, .pasture__content, .story, .gallery__item, .pillar, .article__block'
  );

  if (!items.length) {
    return;
  }

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (item) {
      item.classList.add('is-visible');
    });
    return;
  }

  items.forEach(function (item) {
    item.classList.add('reveal');
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  items.forEach(function (item) {
    observer.observe(item);
  });
})();
