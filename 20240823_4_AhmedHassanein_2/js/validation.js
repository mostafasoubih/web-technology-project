function validateNotBlank(field, label) {
  if (field.value.length > 0 && field.value.trim() === '') {
    field.setCustomValidity(label + ' cannot be only spaces.');
    return false;
  }
  field.setCustomValidity('');
  return true;
}

function attachLiveValidation(field, validatorFn) {
  field.addEventListener('input', validatorFn);
  field.addEventListener('change', validatorFn);
}

function normalizeText(value) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}