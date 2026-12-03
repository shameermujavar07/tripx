/* ==========================================================================
   Smart Trip Planner — Login & Create Account Page Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get('mode') === 'signup' ? 'signup' : 'login';
  const targetFeatureId = Auth.getPendingFeature();

  // If user is already logged in and clicked a feature, forward immediately
  if (Auth.isLoggedIn() && params.get('feature')) {
    window.location.replace(`feature.html?feature=${encodeURIComponent(targetFeatureId)}`);
    return;
  }

  const matchedFeature =
    FEATURES.find((f) => f.id === targetFeatureId) || FEATURES[0];

  const targetFeatureTitle = document.getElementById('targetFeatureTitle');
  const targetFeatureIcon = document.getElementById('targetFeatureIcon');
  const redirectBannerText = document.getElementById('redirectBannerText');

  if (targetFeatureTitle) {
    targetFeatureTitle.textContent = matchedFeature.title;
  }
  if (targetFeatureIcon) {
    targetFeatureIcon.innerHTML =
      FEATURE_ICONS[matchedFeature.icon] || FEATURE_ICONS.compass;
  }
  if (redirectBannerText) {
    redirectBannerText.innerHTML = `You will be redirected to <strong>${matchedFeature.title}</strong> right after login.`;
  }

  const authForm = document.getElementById('authForm');
  const nameGroup = document.getElementById('nameGroup');
  const fullNameInput = document.getElementById('fullNameInput');
  const emailInput = document.getElementById('emailInput');
  const passwordInput = document.getElementById('passwordInput');
  const authMessage = document.getElementById('authMessage');
  const authHeading = document.getElementById('authHeading');
  const authSubheading = document.getElementById('authSubheading');
  const authTabs = document.querySelectorAll('.auth-tab');
  const loginBtn = document.getElementById('loginBtn');
  const createAccountBtn = document.getElementById('createAccountBtn');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const fillDemoBtn = document.getElementById('fillDemoBtn');

  let currentMode = initialMode;

  function setMode(mode) {
    currentMode = mode;
    authTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.getAttribute('data-mode') === mode);
    });

    if (mode === 'signup') {
      nameGroup.style.display = 'block';
      authHeading.textContent = 'Create Your Traveler Account';
      authSubheading.textContent =
        'Sign up in seconds to unlock all 14 Smart Trip Planner features.';
    } else {
      nameGroup.style.display = 'none';
      authHeading.textContent = 'Welcome Back, Traveler';
      authSubheading.textContent =
        'Enter your email and password to continue to your selected trip feature.';
    }
    hideMessage();
  }

  function showMessage(text, type) {
    authMessage.textContent = text;
    authMessage.className = `auth-message ${type}`;
  }

  function hideMessage() {
    authMessage.textContent = '';
    authMessage.className = 'auth-message';
  }

  function validateInputs() {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage('Please enter a valid email address.', 'error');
      emailInput.focus();
      return null;
    }

    if (password.length < 6) {
      showMessage('Password must be at least 6 characters long.', 'error');
      passwordInput.focus();
      return null;
    }

    return { email, password, name: fullNameInput.value.trim() };
  }

  function completeRedirect(actionLabel) {
    showMessage(
      `${actionLabel} successful! Opening ${matchedFeature.title}...`,
      'success'
    );
    setTimeout(() => {
      Auth.clearPendingFeature();
      window.location.href = `feature.html?feature=${encodeURIComponent(
        matchedFeature.id
      )}`;
    }, 550);
  }

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setMode(tab.getAttribute('data-mode'));
    });
  });

  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', () => {
      const isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
    });
  }

  if (fillDemoBtn) {
    fillDemoBtn.addEventListener('click', () => {
      emailInput.value = 'explorer@smarttrip.com';
      passwordInput.value = 'travel123';
      if (currentMode === 'signup') {
        fullNameInput.value = 'Aarav Mehta';
      }
      hideMessage();
    });
  }

  // Login button (submits form)
  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const creds = validateInputs();
    if (!creds) return;

    const res =
      currentMode === 'signup'
        ? Auth.createAccount(creds.email, creds.password, creds.name)
        : Auth.login(creds.email, creds.password);

    if (!res.ok) {
      showMessage(res.message, 'error');
      return;
    }
    completeRedirect(currentMode === 'signup' ? 'Account creation' : 'Login');
  });

  // Create Account button (can work directly with Email & Password or switch to signup)
  createAccountBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email && !password) {
      setMode('signup');
      emailInput.focus();
      return;
    }

    const creds = validateInputs();
    if (!creds) return;

    const res = Auth.createAccount(creds.email, creds.password, creds.name);
    if (!res.ok) {
      showMessage(res.message, 'error');
      return;
    }
    completeRedirect('Account creation');
  });

  setMode(initialMode);
});
