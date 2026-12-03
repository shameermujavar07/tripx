/* ==========================================================================
   Smart Trip Planner — Authentication & Feature Redirection Helper
   ========================================================================== */

const AUTH_STORAGE_KEY = 'stp_user_session';
const ACCOUNTS_STORAGE_KEY = 'stp_registered_accounts';
const PENDING_FEATURE_KEY = 'stp_pending_feature';
const SEARCH_DRAFT_KEY = 'stp_search_draft';

const Auth = {
  getSession() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  isLoggedIn() {
    const session = this.getSession();
    return Boolean(session && session.email);
  },

  getAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  createAccount(email, password, fullName) {
    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();
    const exists = accounts.some((acc) => acc.email === cleanEmail);
    if (exists) {
      return { ok: false, message: 'An account with this email already exists. Please click Login instead.' };
    }
    const name = fullName && fullName.trim() ? fullName.trim() : cleanEmail.split('@')[0];
    accounts.push({ email: cleanEmail, password, name });
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    this._saveSession({ email: cleanEmail, name });
    return { ok: true, user: { email: cleanEmail, name } };
  },

  login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const accounts = this.getAccounts();
    const matched = accounts.find((acc) => acc.email === cleanEmail);

    if (matched && matched.password !== password) {
      return { ok: false, message: 'Incorrect password for this account. Please try again.' };
    }

    const name = matched ? matched.name : cleanEmail.split('@')[0];
    if (!matched) {
      // Smooth onboarding: register demo/new credentials seamlessly or allow quick login
      accounts.push({ email: cleanEmail, password, name });
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    }

    this._saveSession({ email: cleanEmail, name });
    return { ok: true, user: { email: cleanEmail, name } };
  },

  _saveSession(user) {
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        email: user.email,
        name: user.name,
        loggedInAt: new Date().toISOString()
      })
    );
  },

  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  setPendingFeature(featureId) {
    if (featureId) {
      sessionStorage.setItem(PENDING_FEATURE_KEY, featureId);
    }
  },

  getPendingFeature() {
    const params = new URLSearchParams(window.location.search);
    return params.get('feature') || sessionStorage.getItem(PENDING_FEATURE_KEY) || 'destination-search';
  },

  clearPendingFeature() {
    sessionStorage.removeItem(PENDING_FEATURE_KEY);
  },

  saveSearchDraft(draft) {
    sessionStorage.setItem(SEARCH_DRAFT_KEY, JSON.stringify(draft));
  },

  getSearchDraft() {
    try {
      const raw = sessionStorage.getItem(SEARCH_DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  /**
   * Core requirement:
   * - If user is NOT logged in: redirect to login.html?feature=<featureId>
   * - If user IS logged in: redirect straight to feature.html?feature=<featureId>
   */
  navigateToFeature(featureId) {
    const target = featureId || 'destination-search';
    this.setPendingFeature(target);

    if (this.isLoggedIn()) {
      window.location.href = `feature.html?feature=${encodeURIComponent(target)}`;
    } else {
      window.location.href = `login.html?feature=${encodeURIComponent(target)}`;
    }
  }
};
