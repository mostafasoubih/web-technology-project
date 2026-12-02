redirectIfLoggedIn();

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('login-form');
  const usernameInput = document.getElementById('login-username');
  const passwordInput = document.getElementById('login-password');
  const successAlert = document.getElementById('login-success');
  const errorAlert = document.getElementById('login-error');

  const params = new URLSearchParams(window.location.search);
  if (params.get('registered') === '1') {
    successAlert.hidden = false;
  }

  attachLiveValidation(usernameInput, function () {
    validateNotBlank(usernameInput, 'Username');
    errorAlert.hidden = true;
  });

  passwordInput.addEventListener('input', function () {
    errorAlert.hidden = true;
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    errorAlert.hidden = true;

    validateNotBlank(usernameInput, 'Username');
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const usernameValue = normalizeText(usernameInput.value);
    const user = getAll(TABLE.USERS).find(
      u => normalizeText(u.username) === usernameValue
    );

    const enteredHash = await hashPassword(passwordInput.value);

    if (!user || user.password !== enteredHash) {
      errorAlert.textContent = 'Invalid username or password.';
      errorAlert.hidden = false;
      return;
    }

    setSession(user);
    window.location.replace(getHomePage(user.role));
  });
});