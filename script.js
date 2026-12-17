const form = document.querySelector('#auth-form');
const tabs = document.querySelectorAll('[data-mode]');
const nameField = document.querySelector('#name-field');
const termsField = document.querySelector('#terms-field');
const password = document.querySelector('#password');
const passwordToggle = document.querySelector('.password-toggle');
const statusMessage = document.querySelector('#form-status');
let mode = 'signin';

function setMode(nextMode) {
  mode = nextMode;
  const isSignup = mode === 'signup';
  document.querySelector('#form-eyebrow').textContent = isSignup ? 'Start something good' : 'Welcome back';
  document.querySelector('#form-title').textContent = isSignup ? 'Create your account' : 'Sign in to your account';
  document.querySelector('#form-subtitle').textContent = isSignup ? 'Join thousands making room for what matters.' : 'Enter your details to continue your journey.';
  document.querySelector('#submit-label').textContent = isSignup ? 'Create account' : 'Sign in';
  document.querySelector('.forgot-link').classList.toggle('is-hidden', isSignup);
  nameField.classList.toggle('is-hidden', !isSignup);
  termsField.classList.toggle('is-hidden', !isSignup);
  password.setAttribute('autocomplete', isSignup ? 'new-password' : 'current-password');
  tabs.forEach((tab) => {
    if (tab.dataset.mode === 'signin' || tab.dataset.mode === 'signup') {
      tab.classList.toggle('is-active', tab.dataset.mode === mode);
      tab.setAttribute('aria-selected', tab.dataset.mode === mode);
    }
  });
  document.querySelector('#switch-copy').innerHTML = isSignup
    ? 'Already have an account? <button type="button" data-mode="signin">Sign in</button>'
    : 'New to Northstar? <button type="button" data-mode="signup">Create an account</button>';
  document.querySelector('#switch-copy button').addEventListener('click', () => setMode(isSignup ? 'signin' : 'signup'));
  statusMessage.textContent = '';
  clearErrors();
}

function clearErrors() {
  document.querySelectorAll('.has-error').forEach((field) => field.classList.remove('has-error'));
  document.querySelectorAll('.error-message').forEach((message) => { message.textContent = ''; });
}

function showError(input, message) {
  const field = input.closest('.field, .terms-field');
  field.classList.add('has-error');
  field.querySelector('.error-message').textContent = message;
}

tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
passwordToggle.addEventListener('click', () => {
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  passwordToggle.textContent = isHidden ? 'Hide' : 'Show';
  passwordToggle.setAttribute('aria-label', `${isHidden ? 'Hide' : 'Show'} password`);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();
  statusMessage.textContent = '';
  const email = document.querySelector('#email');
  let isValid = true;
  if (mode === 'signup' && document.querySelector('#name').value.trim().length < 2) {
    showError(document.querySelector('#name'), 'Please enter your full name.'); isValid = false;
  }
  if (!email.value.match(/^\S+@\S+\.\S+$/)) { showError(email, 'Enter a valid email address.'); isValid = false; }
  if (password.value.length < 8) { showError(password, 'Use at least 8 characters.'); isValid = false; }
  const terms = document.querySelector('#terms');
  if (mode === 'signup' && !terms.checked) { showError(terms, 'Please accept the terms to continue.'); isValid = false; }
  if (isValid) {
    statusMessage.textContent = mode === 'signup' ? 'Your account is ready — welcome to Northstar.' : 'Signed in successfully. Welcome back.';
    form.reset();
    password.type = 'password';
    passwordToggle.textContent = 'Show';
  }
});
