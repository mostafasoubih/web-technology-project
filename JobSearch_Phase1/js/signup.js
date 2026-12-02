redirectIfLoggedIn();

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('signup-form');
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('signup-email');
  const passwordInput = document.getElementById('signup-password');
  const confirmInput = document.getElementById('confirm-password');
  const roleRadios = document.querySelectorAll('input[name="role"]');
  const companyGroup = document.getElementById('company-group');
  const companyInput = document.getElementById('company-name');

  function validateUniqueUsername() {
    const value = normalizeText(usernameInput.value);
    if (!value) {
      usernameInput.setCustomValidity('');
      return;
    }
    const exists = getAll(TABLE.USERS).some(
      user => normalizeText(user.username) === value
    );
    usernameInput.setCustomValidity(
      exists ? 'This username is already taken.' : ''
    );
  }

  function validateUniqueEmail() {
    const value = normalizeText(emailInput.value);
    if (!value) {
      emailInput.setCustomValidity('');
      return;
    }
    const exists = getAll(TABLE.USERS).some(
      user => normalizeText(user.email) === value
    );
    emailInput.setCustomValidity(
      exists ? 'This email is already registered.' : ''
    );
  }

  function validatePasswordMatch() {
    if (confirmInput.value && confirmInput.value !== passwordInput.value) {
      confirmInput.setCustomValidity('Passwords do not match.');
    } else {
      confirmInput.setCustomValidity('');
    }
  }
  function getSelectedRole() {
    const checked = document.querySelector('input[name="role"]:checked');
    return checked ? checked.value : '';
  }

  function validateCompanyName() {
    if (companyInput.required) {
      validateNotBlank(companyInput, 'Company name');
    } else {
      companyInput.setCustomValidity('');
    }
  }

  function toggleCompanyField() {
    const isAdmin = getSelectedRole() === 'companyAdmin';
    companyGroup.hidden = !isAdmin;
    companyInput.required = isAdmin;

    if (!isAdmin) {
      companyInput.value = '';
      companyInput.setCustomValidity('');
    }
  }

  // Live validation on input & change
  attachLiveValidation(usernameInput, validateUniqueUsername);
  attachLiveValidation(emailInput, validateUniqueEmail);
  attachLiveValidation(passwordInput, validatePasswordMatch);
  attachLiveValidation(confirmInput, validatePasswordMatch);
  attachLiveValidation(companyInput, validateCompanyName);

  roleRadios.forEach(radio => {
    radio.addEventListener('change', toggleCompanyField);
  });

  // Submit handler
  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    validateUniqueUsername();
    validateUniqueEmail();
    validatePasswordMatch();
    validateCompanyName();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const role = getSelectedRole();
    const hashedPassword = await hashPassword(passwordInput.value);

    const newUser = {
      username: usernameInput.value.trim(),
      email: emailInput.value.trim(),
      password: hashedPassword,
      role: role
    };

    if (role === 'companyAdmin') {
      newUser.companyName = companyInput.value.trim();
    }

    insert(TABLE.USERS, newUser);
    window.location.href = 'login.html?registered=1';
  });
});