export const validateName = (name) => {
  if (!name || name.trim().length < 2) return { valid: false, message: 'Name must be at least 2 characters.' };
  return { valid: true, message: '' };
}

export const validateAge = (age) => {
  const val = parseInt(age, 10);
  if (isNaN(val) || val < 18 || val > 60) return { valid: false, message: 'Age must be between 18 and 60.' };
  return { valid: true, message: '' };
}

export const validatePhone = (phone) => {
  const regex = /^[6-9]\d{9}$/;
  if (!regex.test(phone)) return { valid: false, message: 'Enter a valid 10-digit mobile number.' };
  return { valid: true, message: '' };
}

export const validateCity = (city) => {
  if (!city || city.trim().length < 2) return { valid: false, message: 'City must be at least 2 characters.' };
  return { valid: true, message: '' };
}

export const validateBloodGroup = (group) => {
  if (!group) return { valid: false, message: 'Please select a blood group.' };
  return { valid: true, message: '' };
}

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return { valid: false, message: 'Enter a valid email address.' };
  return { valid: true, message: '' };
}

export const validateLength = (str, min, max, name) => {
  if (str && str.trim().length < min) return { valid: false, message: `${name} must be at least ${min} characters.`};
  if (str && str.trim().length > max) return { valid: false, message: `${name} must be fewer than ${max} characters.`};
  return { valid: true, message: ''};
}

export const validateField = (inputEl) => {
  const id = inputEl.id;
  const value = inputEl.value;
  let result = { valid: true, message: '' };

  if (inputEl.required && !value && inputEl.type !== 'checkbox') {
    return { valid: false, message: 'This field is required.' };
  }
  if (!value && !inputEl.required) {
    return { valid: true, message: '' };
  }

  if (id.includes('name')) result = validateName(value);
  else if (id === 'age') result = validateAge(value);
  else if (id.includes('phone')) result = validatePhone(value);
  else if (id.includes('city')) result = validateCity(value);
  else if (id.includes('blood-group') || id === 'filter-group') result = validateBloodGroup(value);
  else if (id.includes('email')) result = validateEmail(value);

  return result;
}

export const applyValidation = (inputEl) => {
  if (inputEl.type === 'checkbox') {
     if (inputEl.required && !inputEl.checked) {
       inputEl.classList.add('is-error');
       return false;
     }
     inputEl.classList.remove('is-error');
     return true;
  }

  const result = validateField(inputEl);
  let errorEl = inputEl.parentElement.querySelector('.field-error');
  // Handle stepper input
  if (inputEl.parentElement.classList.contains('stepper')) {
     errorEl = inputEl.parentElement.parentElement.querySelector('.field-error');
  }
  
  if (!result.valid) {
    inputEl.classList.add('is-error');
    if (errorEl) {
      errorEl.textContent = result.message;
      errorEl.classList.add('visible');
    }
  } else {
    inputEl.classList.remove('is-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  }
  return result.valid;
}
