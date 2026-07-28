const form = document.getElementById('jobForm');
const successMsg = document.getElementById('successMsg');

const fields = {
  name: {
    input: document.getElementById('name'),
    error: document.getElementById('nameError'),
    validate: (val) => val.trim().length >= 2,
    message: 'Name must be at least 2 characters.'
  },
  email: {
    input: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
    message: 'Please enter a valid email address.'
  },
  phone: {
    input: document.getElementById('phone'),
    error: document.getElementById('phoneError'),
    validate: (val) => /^\d{10}$/.test(val.trim()),
    message: 'Phone number must be exactly 10 digits.'
  },
  message: {
    input: document.getElementById('message'),
    error: document.getElementById('messageError'),
    validate: (val) => val.trim().length >= 10,
    message: 'Message must be at least 10 characters.'
  }
};

function validateField(field) {
  const value = field.input.value;
  const isValid = field.validate(value);

  if (!isValid) {
    field.input.classList.add('invalid');
    field.error.textContent = field.message;
  } else {
    field.input.classList.remove('invalid');
    field.error.textContent = '';
  }
  return isValid;
}

// Live validation as user types
Object.values(fields).forEach((field) => {
  field.input.addEventListener('input', () => validateField(field));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMsg.classList.remove('show');

  let allValid = true;
  Object.values(fields).forEach((field) => {
    const valid = validateField(field);
    if (!valid) allValid = false;
  });

  if (allValid) {
    successMsg.classList.add('show');
    form.reset();
    Object.values(fields).forEach((field) => field.input.classList.remove('invalid'));
  }
});
