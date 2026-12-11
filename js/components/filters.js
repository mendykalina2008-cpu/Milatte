(function () {
  var root = document.querySelector('[data-filters]');

  if (!root) {
    return;
  }

  var buttons = root.querySelectorAll('[data-filter]');
  var stories = document.querySelectorAll('[data-category]');
  var status = document.getElementById('filter-status');

  function showAll() {
    buttons.forEach(function (button) {
      button.classList.remove('is-active');
      button.setAttribute('aria-pressed', 'false');
    });

    stories.forEach(function (story) {
      story.hidden = false;
    });

    if (status) {
      status.textContent = 'Showing all stories';
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var value = button.getAttribute('data-filter');
      var wasActive = button.classList.contains('is-active');

      if (wasActive) {
        showAll();
        return;
      }

      buttons.forEach(function (item) {
        var active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      var label = button.textContent.trim();
      var count = 0;

      stories.forEach(function (story) {
        var match = story.getAttribute('data-category') === value;
        story.hidden = !match;
        if (match) {
          count += 1;
        }
      });

      if (status) {
        status.textContent =
          'Showing ' + count + ' ' + (count === 1 ? 'story' : 'stories') + ' in ' + label;
      }
    });
  });
})();
