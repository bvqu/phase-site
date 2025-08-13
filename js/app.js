const formElement = document.getElementById('loginForm');
const emailInputElement = document.getElementById('email');
const passwordInputElement = document.getElementById('password');
const messageElement = document.getElementById('message');
const togglePasswordButton = document.getElementById('togglePassword');

function setMessage(text, type = 'success') {
  messageElement.textContent = text;
  messageElement.classList.remove('error', 'success');
  messageElement.classList.add(type);
}

function isValidEmailAddress(value) {
  return /.+@.+\..+/.test(value);
}

function simulateLoginRequest({ email, password, remember }) {
  return new Promise((resolve, reject) => {
    // Simulated network latency
    setTimeout(() => {
      const isValid = isValidEmailAddress(email) && password.length >= 8;
      if (!isValid) {
        reject(new Error('Invalid credentials'));
        return;
      }

      if (remember) {
        try {
          localStorage.setItem('phase_demo_user', JSON.stringify({ email }));
        } catch (_) {}
      }

      resolve({ ok: true });
    }, 650);
  });
}

formElement.addEventListener('submit', async (event) => {
  event.preventDefault();
  setMessage('Signing in…', 'success');

  const email = emailInputElement.value.trim();
  const password = passwordInputElement.value;
  const remember = document.getElementById('remember').checked;

  if (!isValidEmailAddress(email)) {
    setMessage('Please enter a valid email address.', 'error');
    emailInputElement.focus();
    return;
  }

  if (password.length < 8) {
    setMessage('Password must be at least 8 characters.', 'error');
    passwordInputElement.focus();
    return;
  }

  try {
    await simulateLoginRequest({ email, password, remember });
    setMessage('Logged in successfully (demo).', 'success');
  } catch (error) {
    setMessage('Invalid email or password.', 'error');
  }
});

// Toggle password visibility
if (togglePasswordButton) {
  togglePasswordButton.addEventListener('click', () => {
    const isCurrentlyHidden = passwordInputElement.type === 'password';
    passwordInputElement.type = isCurrentlyHidden ? 'text' : 'password';
    togglePasswordButton.textContent = isCurrentlyHidden ? 'Hide' : 'Show';
    togglePasswordButton.setAttribute('aria-pressed', String(isCurrentlyHidden));
  });
}