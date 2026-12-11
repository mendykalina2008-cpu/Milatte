(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var form = document.querySelector('.newsletter__form');

  if (!form) {
    return;
  }

  var input = form.querySelector('.newsletter__input');
  var error = form.querySelector('.newsletter__error');
  var button = form.querySelector('button[type="submit"]');

  if (!input || !error || !button) {
    return;
  }

  function showError(message) {
    input.classList.add('is-invalid');
    error.textContent = message;
    error.hidden = false;
  }

  function clearError() {
    input.classList.remove('is-invalid');
    error.hidden = true;
  }

  input.addEventListener('input', clearError);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim();

    if (!value) {
      showError('Please enter your email');
      input.focus();
      return;
    }

    if (!EMAIL_RE.test(value)) {
      showError('Please enter a valid email');
      input.focus();
      return;
    }

    clearError();
    var originalText = button.textContent;
    button.textContent = 'Subscribed!';
    button.disabled = true;
    form.reset();

    window.setTimeout(function () {
      button.textContent = originalText;
      button.disabled = false;
    }, 2200);
  });
})();
