/* ==========================================================================
   Smart Trip Planner — Home Page Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const navActions = document.getElementById('navActions');
  const featuresGrid = document.getElementById('featuresGrid');
  const destinationsGrid = document.getElementById('destinationsGrid');
  const filterPills = document.querySelectorAll('.filter-pill');
  const searchForm = document.getElementById('heroSearchForm');
  const searchTabs = document.querySelectorAll('.search-tab');

  let activeSearchFeature = 'destination-search';

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 12) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Hero background slideshow
  const slides = document.querySelectorAll('.hero-bg-slide');
  if (slides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5500);
  }

  // Render Auth state in Navbar (Home page never blocks user!)
  function renderNavAuth() {
    if (!navActions) return;
    const session = Auth.getSession();

    if (session && session.email) {
      const initial = (session.name || session.email).charAt(0).toUpperCase();
      navActions.innerHTML = `
        <div class="user-pill" title="${session.email}">
          <span class="user-avatar">${initial}</span>
          <span>${session.name}</span>
        </div>
        <button type="button" class="btn btn-blue" id="openWorkspaceBtn">My Planner</button>
        <button type="button" class="btn btn-outline" id="logoutBtn">Logout</button>
      `;

      document.getElementById('openWorkspaceBtn').addEventListener('click', () => {
        Auth.navigateToFeature('destination-search');
      });

      document.getElementById('logoutBtn').addEventListener('click', () => {
        Auth.logout();
        renderNavAuth();
      });
    } else {
      navActions.innerHTML = `
        <a href="login.html" class="btn btn-outline">Login</a>
        <a href="login.html?mode=signup" class="btn btn-primary">Create Account</a>
      `;
    }
  }

  // Render all 14 clickable Feature Cards
  function renderFeatures(category = 'all') {
    if (!featuresGrid) return;
    const list =
      category === 'all' ? FEATURES : FEATURES.filter((item) => item.category === category);

    featuresGrid.innerHTML = list
      .map(
        (feature) => `
      <button
        type="button"
        class="feature-card"
        data-feature-id="${feature.id}"
        aria-label="Open ${feature.title}"
      >
        <div class="feature-card-media">
          <img src="${feature.image}" alt="${feature.title}" />
          <span class="feature-tag">${feature.tag}</span>
          <span class="feature-icon-badge" aria-hidden="true">
            ${FEATURE_ICONS[feature.icon] || FEATURE_ICONS.compass}
          </span>
        </div>
        <div class="feature-card-body">
          <h3 class="feature-card-title">${feature.title}</h3>
          <p class="feature-card-desc">${feature.description}</p>
          <div class="feature-card-cta">
            <span>Explore Feature</span>
            <span class="arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      </button>
    `
      )
      .join('');

    featuresGrid.querySelectorAll('.feature-card').forEach((card) => {
      card.addEventListener('click', () => {
        const featureId = card.getAttribute('data-feature-id');
        Auth.navigateToFeature(featureId);
      });
    });
  }

  // Render Popular Destinations Showcase
  function renderDestinations() {
    if (!destinationsGrid) return;
    destinationsGrid.innerHTML = POPULAR_DESTINATIONS.slice(0, 4)
      .map(
        (dest) => `
      <button type="button" class="dest-card" data-dest="${dest.name}">
        <img src="${dest.image}" alt="${dest.name}" loading="lazy" />
        <div class="dest-card-overlay">
          <span class="dest-price">From ₹${dest.budgetPerDay.toLocaleString('en-IN')}/day</span>
          <h3>${dest.name}</h3>
          <p>${dest.tagline}</p>
        </div>
      </button>
    `
      )
      .join('');

    destinationsGrid.querySelectorAll('.dest-card').forEach((card) => {
      card.addEventListener('click', () => {
        const destName = card.getAttribute('data-dest');
        Auth.saveSearchDraft({ destination: destName });
        Auth.navigateToFeature('destination-search');
      });
    });
  }

  // Category filter pills for the 14 features
  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderFeatures(pill.getAttribute('data-filter'));
    });
  });

  // MakeMyTrip-style search tabs (switches intended target feature)
  searchTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      searchTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeSearchFeature = tab.getAttribute('data-target-feature') || 'destination-search';
    });
  });

  // Hero Search Form submission -> saves draft & triggers gated feature flow
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const destination = document.getElementById('searchDestination').value.trim();
      const date = document.getElementById('searchDate').value;
      const travelers = document.getElementById('searchTravelers').value;
      const budget = document.getElementById('searchBudget').value;

      Auth.saveSearchDraft({ destination, date, travelers, budget });
      Auth.navigateToFeature(activeSearchFeature);
    });
  }

  // Quick-strip & any element with [data-feature-trigger]
  document.querySelectorAll('[data-feature-trigger]').forEach((el) => {
    el.addEventListener('click', () => {
      const featureId = el.getAttribute('data-feature-trigger');
      Auth.navigateToFeature(featureId);
    });
  });

  renderNavAuth();
  renderFeatures('all');
  renderDestinations();
});
