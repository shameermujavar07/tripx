/* ==========================================================================
   Smart Trip Planner — Interactive 14-Feature Workspace
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  let activeFeatureId = params.get('feature') || 'destination-search';

  // Enforce login gate on feature workspace
  if (!Auth.isLoggedIn()) {
    Auth.setPendingFeature(activeFeatureId);
    window.location.replace(`login.html?feature=${encodeURIComponent(activeFeatureId)}`);
    return;
  }

  const session = Auth.getSession();
  const draft = Auth.getSearchDraft() || {};
  const navActions = document.getElementById('workspaceNavActions');
  const sidebarList = document.getElementById('sidebarList');
  const featureStage = document.getElementById('featureStage');
  const toastEl = document.getElementById('toast');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Render authenticated navbar
  const initial = (session.name || session.email).charAt(0).toUpperCase();
  navActions.innerHTML = `
    <a href="index.html" class="btn btn-outline">Home</a>
    <div class="user-pill" title="${session.email}">
      <span class="user-avatar">${initial}</span>
      <span>${session.name}</span>
    </div>
    <button type="button" class="btn btn-primary" id="workspaceLogoutBtn">Logout</button>
  `;

  document.getElementById('workspaceLogoutBtn').addEventListener('click', () => {
    Auth.logout();
    window.location.href = 'index.html';
  });

  // Render sidebar with all 14 features
  function renderSidebar() {
    sidebarList.innerHTML = FEATURES.map(
      (f) => `
      <button
        type="button"
        class="sidebar-item ${f.id === activeFeatureId ? 'active' : ''}"
        data-id="${f.id}"
      >
        <span class="s-icon">${FEATURE_ICONS[f.icon] || FEATURE_ICONS.compass}</span>
        <span>${f.title}</span>
      </button>
    `
    ).join('');

    sidebarList.querySelectorAll('.sidebar-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.getAttribute('data-id');
        switchFeature(nextId);
      });
    });
  }

  function switchFeature(featureId) {
    const valid = FEATURES.some((f) => f.id === featureId);
    activeFeatureId = valid ? featureId : 'destination-search';
    const url = new URL(window.location.href);
    url.searchParams.set('feature', activeFeatureId);
    window.history.replaceState({}, '', url.toString());
    renderSidebar();
    renderFeatureStage();
  }

  function renderFeatureStage() {
    const feature = FEATURES.find((f) => f.id === activeFeatureId) || FEATURES[0];
    document.title = `${feature.title} — Smart Trip Planner`;

    featureStage.innerHTML = `
      <section class="stage-hero">
        <div class="stage-hero-bg" style="background-image: url('${feature.image}')"></div>
        <div class="stage-hero-content">
          <span class="stage-badge">${feature.tag}</span>
          <h1>${feature.title}</h1>
          <p>${feature.description}</p>
        </div>
        <div style="position: relative; z-index: 1">
          <a href="index.html" class="btn btn-outline">Explore All Cards</a>
        </div>
      </section>
      <section class="stage-panel" id="stagePanelBody"></section>
    `;

    const body = document.getElementById('stagePanelBody');
    const renderers = {
      'destination-search': renderDestinationSearch,
      'budget-planning': renderBudgetPlanning,
      'hotel-recommendations': renderHotels,
      'restaurant-recommendations': renderRestaurants,
      'tourist-places': renderTouristPlaces,
      'hidden-places': renderHiddenPlaces,
      'bus-train-info': renderBusTrainInfo,
      'bike-car-rentals': renderRentals,
      'day-wise-schedule': renderSchedule,
      'route-navigation': renderRouteNavigation,
      'local-foods': renderLocalFoods,
      'language-translator': renderTranslator,
      'place-history': renderPlaceHistory,
      'estimated-expenses': renderExpenseEstimator
    };

    const fn = renderers[feature.id] || renderDestinationSearch;
    fn(body);
  }

  // 1. Destination Search
  function renderDestinationSearch(container) {
    container.innerHTML = `
      <div class="controls-row">
        <input type="text" id="destQueryInput" class="control-input" style="flex:1; min-width: 220px" placeholder="Search city, mountain, beach..." value="${draft.destination || ''}" />
        <select id="destVibeSelect" class="control-select">
          <option value="all">All Vibes</option>
          <option value="Beach">Beach</option>
          <option value="Heritage">Heritage</option>
          <option value="Mountains">Mountains</option>
          <option value="Nature">Nature</option>
        </select>
      </div>
      <div class="cards-grid-3" id="destResults"></div>
    `;

    const queryInput = document.getElementById('destQueryInput');
    const vibeSelect = document.getElementById('destVibeSelect');
    const resultsEl = document.getElementById('destResults');

    function update() {
      const q = queryInput.value.trim().toLowerCase();
      const vibe = vibeSelect.value;
      const filtered = POPULAR_DESTINATIONS.filter((d) => {
        const matchText =
          !q || d.name.toLowerCase().includes(q) || d.tagline.toLowerCase().includes(q);
        const matchVibe = vibe === 'all' || d.vibe === vibe;
        return matchText && matchVibe;
      });

      if (!filtered.length) {
        resultsEl.innerHTML = `<p style="color: var(--slate-600)">No destinations matched "${queryInput.value}". Try Goa, Jaipur, or Manali.</p>`;
        return;
      }

      resultsEl.innerHTML = filtered
        .map(
          (d) => `
        <article class="info-card">
          <img class="card-thumb" src="${d.image}" alt="${d.name}" />
          <div class="info-card-body">
            <div class="card-meta-row">
              <span class="badge badge-blue">${d.vibe}</span>
              <span class="badge badge-orange">★ ${d.rating}</span>
            </div>
            <h3>${d.name}</h3>
            <p style="font-size:0.88rem; color: var(--slate-600)">${d.tagline}</p>
            <div class="card-meta-row" style="margin-top:auto; padding-top:8px">
              <span class="price-tag">₹${d.budgetPerDay.toLocaleString('en-IN')}/day</span>
              <button type="button" class="btn btn-primary plan-dest-btn" data-name="${d.name}">Plan Trip</button>
            </div>
          </div>
        </article>
      `
        )
        .join('');

      resultsEl.querySelectorAll('.plan-dest-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          showToast(`Selected ${btn.getAttribute('data-name')}! Opening Day-Wise Schedule.`);
          switchFeature('day-wise-schedule');
        });
      });
    }

    queryInput.addEventListener('input', update);
    vibeSelect.addEventListener('change', update);
    update();
  }

  // 2. Budget-Based Trip Planning
  function renderBudgetPlanning(container) {
    const initialBudget = Number(draft.budget) || 25000;
    const initialTravelers = Number(draft.travelers) || 2;

    container.innerHTML = `
      <div class="controls-row">
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:700; color:var(--slate-500)">TOTAL BUDGET (₹)</label>
          <input type="number" id="bpBudget" class="control-input" min="3000" step="1000" value="${initialBudget}" />
        </div>
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:700; color:var(--slate-500)">DAYS</label>
          <input type="number" id="bpDays" class="control-input" min="1" max="15" value="4" style="width:90px" />
        </div>
        <div>
          <label style="display:block; font-size:0.78rem; font-weight:700; color:var(--slate-500)">TRAVELERS</label>
          <input type="number" id="bpPeople" class="control-input" min="1" max="12" value="${initialTravelers}" style="width:95px" />
        </div>
      </div>
      <div class="kpi-row" id="bpKpis"></div>
      <h3 style="margin-bottom:14px; color:var(--blue-900)">Recommended Destinations Within Your Budget</h3>
      <div class="cards-grid-3" id="bpMatches"></div>
    `;

    const bpBudget = document.getElementById('bpBudget');
    const bpDays = document.getElementById('bpDays');
    const bpPeople = document.getElementById('bpPeople');

    function recalc() {
      const budget = Math.max(3000, Number(bpBudget.value) || 20000);
      const days = Math.max(1, Number(bpDays.value) || 4);
      const people = Math.max(1, Number(bpPeople.value) || 2);
      const perPersonPerDay = Math.round(budget / (days * people));
      const stayCap = Math.round(budget * 0.4);
      const foodCap = Math.round(budget * 0.25);

      document.getElementById('bpKpis').innerHTML = `
        <div class="kpi-box"><small>Per Person / Day</small><strong>₹${perPersonPerDay.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box orange"><small>Stay Allocation (40%)</small><strong>₹${stayCap.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box"><small>Food & Cafes (25%)</small><strong>₹${foodCap.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box orange"><small>Transit & Activities</small><strong>₹${(budget - stayCap - foodCap).toLocaleString('en-IN')}</strong></div>
      `;

      const matches = POPULAR_DESTINATIONS.map((d) => ({
        ...d,
        estTotal: d.budgetPerDay * days * people
      })).sort((a, b) => Math.abs(a.estTotal - budget) - Math.abs(b.estTotal - budget));

      document.getElementById('bpMatches').innerHTML = matches
        .slice(0, 3)
        .map((d) => {
          const fits = d.estTotal <= budget;
          return `
          <article class="info-card">
            <img class="card-thumb" src="${d.image}" alt="${d.name}" />
            <div class="info-card-body">
              <div class="card-meta-row">
                <span class="badge ${fits ? 'badge-green' : 'badge-orange'}">${fits ? 'Within Budget' : 'Stretch Option'}</span>
                <span class="badge badge-blue">${days} Days</span>
              </div>
              <h3>${d.name}</h3>
              <p style="font-size:0.86rem; color:var(--slate-600)">Estimated for ${people} travelers: <strong>₹${d.estTotal.toLocaleString('en-IN')}</strong></p>
              <button type="button" class="btn btn-blue" style="margin-top:auto" onclick="document.querySelector('[data-id=estimated-expenses]').click()">Open Expense Split</button>
            </div>
          </article>
        `;
        })
        .join('');
    }

    [bpBudget, bpDays, bpPeople].forEach((el) => el.addEventListener('input', recalc));
    recalc();
  }

  // 3. Hotel Recommendations
  function renderHotels(container) {
    container.innerHTML = `
      <div class="controls-row">
        <select id="hotelTier" class="control-select">
          <option value="all">All Stay Tiers</option>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
        </select>
      </div>
      <div class="cards-grid-2" id="hotelsGrid"></div>
    `;

    const tierEl = document.getElementById('hotelTier');
    const grid = document.getElementById('hotelsGrid');

    function render() {
      const tier = tierEl.value;
      const list =
        tier === 'all' ? FEATURE_DATA.hotels : FEATURE_DATA.hotels.filter((h) => h.tier === tier);
      grid.innerHTML = list
        .map(
          (h) => `
        <article class="info-card">
          <img class="card-thumb" src="${h.image}" alt="${h.name}" />
          <div class="info-card-body">
            <div class="card-meta-row">
              <span class="badge badge-blue">${h.city} • ${h.tier}</span>
              <span class="badge badge-orange">★ ${h.rating}</span>
            </div>
            <h3>${h.name}</h3>
            <p style="font-size:0.86rem; color:var(--slate-600)">${h.amenities}</p>
            <div class="card-meta-row" style="margin-top:auto; padding-top:8px">
              <span class="price-tag">₹${h.price.toLocaleString('en-IN')} / night</span>
              <button type="button" class="btn btn-primary book-hotel-btn" data-name="${h.name}">Shortlist Stay</button>
            </div>
          </div>
        </article>
      `
        )
        .join('');

      grid.querySelectorAll('.book-hotel-btn').forEach((b) =>
        b.addEventListener('click', () =>
          showToast(`${b.getAttribute('data-name')} added to your trip shortlist!`)
        )
      );
    }
    tierEl.addEventListener('change', render);
    render();
  }

  // 4. Restaurant Recommendations
  function renderRestaurants(container) {
    container.innerHTML = `
      <div class="controls-row">
        <select id="dietFilter" class="control-select">
          <option value="all">All Dietary Options</option>
          <option value="Veg">Veg / Pure Veg</option>
          <option value="Non-Veg">Non-Veg & Seafood</option>
        </select>
      </div>
      <div class="cards-grid-2" id="restGrid"></div>
    `;
    const dietEl = document.getElementById('dietFilter');
    const grid = document.getElementById('restGrid');

    function render() {
      const val = dietEl.value;
      const list =
        val === 'all'
          ? FEATURE_DATA.restaurants
          : FEATURE_DATA.restaurants.filter((r) => r.diet.includes(val));

      grid.innerHTML = list
        .map(
          (r) => `
        <article class="info-card">
          <img class="card-thumb" src="${r.image}" alt="${r.name}" />
          <div class="info-card-body">
            <div class="card-meta-row">
              <span class="badge badge-blue">${r.city} • ${r.cuisine}</span>
              <span class="badge badge-green">${r.diet}</span>
            </div>
            <h3>${r.name}</h3>
            <p style="font-size:0.86rem; color:var(--slate-600)">Must try: <strong>${r.dish}</strong> • ★ ${r.rating}</p>
            <div class="card-meta-row" style="margin-top:auto; padding-top:8px">
              <span class="price-tag">₹${r.costForTwo} for two</span>
              <button type="button" class="btn btn-primary reserve-btn" data-name="${r.name}">Save Spot</button>
            </div>
          </div>
        </article>
      `
        )
        .join('');
      grid.querySelectorAll('.reserve-btn').forEach((b) =>
        b.addEventListener('click', () =>
          showToast(`Saved ${b.getAttribute('data-name')} to dining favorites!`)
        )
      );
    }
    dietEl.addEventListener('change', render);
    render();
  }

  // 5. Tourist Places
  function renderTouristPlaces(container) {
    container.innerHTML = `<div class="cards-grid-2">${FEATURE_DATA.touristPlaces
      .map(
        (p) => `
      <article class="info-card">
        <img class="card-thumb" src="${p.image}" alt="${p.name}" />
        <div class="info-card-body">
          <div class="card-meta-row">
            <span class="badge badge-blue">${p.city}</span>
            <span class="badge badge-orange">Entry: ${p.fee}</span>
          </div>
          <h3>${p.name}</h3>
          <p style="font-size:0.86rem; color:var(--slate-600)">Hours: ${p.timing} • Best at ${p.bestTime}</p>
          <button type="button" class="btn btn-blue add-place-btn" data-name="${p.name}" style="margin-top:auto">Add to Day Schedule</button>
        </div>
      </article>
    `
      )
      .join('')}</div>`;

    container.querySelectorAll('.add-place-btn').forEach((b) =>
      b.addEventListener('click', () =>
        showToast(`Added "${b.getAttribute('data-name')}" to your Day-Wise Schedule!`)
      )
    );
  }

  // 6. Hidden Places
  function renderHiddenPlaces(container) {
    container.innerHTML = `<div class="cards-grid-2">${FEATURE_DATA.hiddenPlaces
      .map(
        (p) => `
      <article class="info-card">
        <img class="card-thumb" src="${p.image}" alt="${p.name}" />
        <div class="info-card-body">
          <div class="card-meta-row">
            <span class="badge badge-blue">${p.city}</span>
            <span class="badge badge-green">${p.crowd}</span>
          </div>
          <h3>${p.name}</h3>
          <p style="font-size:0.88rem; color:var(--slate-600)"><strong>Local Insider Tip:</strong> ${p.tip}</p>
        </div>
      </article>
    `
      )
      .join('')}</div>`;
  }

  // 7. Bus & Train Information
  function renderBusTrainInfo(container) {
    container.innerHTML = `
      <div class="controls-row">
        <select id="transitMode" class="control-select">
          <option value="all">All Buses & Trains</option>
          <option value="Train">Trains Only</option>
          <option value="Bus">Buses Only</option>
        </select>
      </div>
      <div class="timeline-list" id="transitList"></div>
    `;
    const modeEl = document.getElementById('transitMode');
    const listEl = document.getElementById('transitList');

    function render() {
      const m = modeEl.value;
      const items =
        m === 'all' ? FEATURE_DATA.transit : FEATURE_DATA.transit.filter((t) => t.mode === m);
      listEl.innerHTML = items
        .map(
          (t) => `
        <div class="timeline-item" style="flex-wrap:wrap">
          <div>
            <span class="badge ${t.mode === 'Train' ? 'badge-blue' : 'badge-orange'}">${t.mode} • ${t.classType}</span>
            <h3 style="margin-top:6px; font-size:1.02rem">${t.name}</h3>
            <p style="font-size:0.86rem; color:var(--slate-600)">${t.from} (${t.dep}) → ${t.to} (${t.arr}) • Duration: ${t.duration}</p>
          </div>
          <div style="display:flex; align-items:center; gap:14px">
            <span class="price-tag">${t.fare}</span>
            <button type="button" class="btn btn-primary transit-btn" data-name="${t.name}">Check Seats</button>
          </div>
        </div>
      `
        )
        .join('');
      listEl.querySelectorAll('.transit-btn').forEach((b) =>
        b.addEventListener('click', () =>
          showToast(`Seats available on ${b.getAttribute('data-name')}!`)
        )
      );
    }
    modeEl.addEventListener('change', render);
    render();
  }

  // 8. Bike & Car Rentals
  function renderRentals(container) {
    container.innerHTML = `
      <div class="controls-row">
        <select id="rentalType" class="control-select">
          <option value="all">Bikes & Cars</option>
          <option value="Bike">Two-Wheelers & Bikes</option>
          <option value="Car">Cars & 4x4 SUVs</option>
        </select>
        <div>
          <label style="font-size:0.82rem; font-weight:700; color:var(--slate-600)">Rental Days:</label>
          <input type="number" id="rentalDays" class="control-input" min="1" max="30" value="3" style="width:80px" />
        </div>
      </div>
      <div class="cards-grid-2" id="rentalsGrid"></div>
    `;

    const typeEl = document.getElementById('rentalType');
    const daysEl = document.getElementById('rentalDays');
    const grid = document.getElementById('rentalsGrid');

    function render() {
      const type = typeEl.value;
      const days = Math.max(1, Number(daysEl.value) || 1);
      const list =
        type === 'all' ? FEATURE_DATA.rentals : FEATURE_DATA.rentals.filter((r) => r.type === type);

      grid.innerHTML = list
        .map(
          (r) => `
        <article class="info-card">
          <img class="card-thumb" src="${r.image}" alt="${r.name}" />
          <div class="info-card-body">
            <div class="card-meta-row">
              <span class="badge badge-blue">${r.type}</span>
              <span class="badge badge-orange">${r.city}</span>
            </div>
            <h3>${r.name}</h3>
            <p style="font-size:0.86rem; color:var(--slate-600)">${r.fuel} • Refundable deposit ${r.deposit}</p>
            <div class="card-meta-row" style="margin-top:auto; padding-top:8px">
              <div>
                <div class="price-tag">₹${(r.rate * days).toLocaleString('en-IN')} <small style="font-size:0.75rem; color:var(--slate-500)">(${days}d)</small></div>
              </div>
              <button type="button" class="btn btn-primary rent-btn" data-name="${r.name}">Reserve</button>
            </div>
          </div>
        </article>
      `
        )
        .join('');
      grid.querySelectorAll('.rent-btn').forEach((b) =>
        b.addEventListener('click', () =>
          showToast(`Reserved ${b.getAttribute('data-name')} for ${days} day(s)!`)
        )
      );
    }

    typeEl.addEventListener('change', render);
    daysEl.addEventListener('input', render);
    render();
  }

  // 9. Day-Wise Trip Schedule
  function renderSchedule(container) {
    const scheduleData = {
      1: [
        { time: '09:00 AM', title: 'Arrival, Hotel Check-in & Fresh Up', done: true },
        { time: '11:30 AM', title: 'Local Heritage Quarter Walking Tour', done: false },
        { time: '01:30 PM', title: 'Famous Local Food Lunch Trail', done: false },
        { time: '05:15 PM', title: 'Sunset Fort Viewpoint & Cafe', done: false }
      ],
      2: [
        { time: '07:30 AM', title: 'Early Morning Hidden Waterfall / Stepwell Visit', done: false },
        { time: '12:00 PM', title: 'Iconic Tourist Landmark & Museum', done: false },
        { time: '04:00 PM', title: 'Scooter Ride Through Scenic Coastal / Hill Road', done: false },
        { time: '08:00 PM', title: 'Rooftop Dinner & Live Acoustic Music', done: false }
      ],
      3: [
        { time: '08:30 AM', title: 'Artisan Bazaar & Souvenir Shopping', done: false },
        { time: '01:00 PM', title: 'Checkout & Scenic Route Drive Back', done: false }
      ]
    };

    let activeDay = 1;

    container.innerHTML = `
      <div class="day-tabs" id="dayTabs">
        <button type="button" class="filter-pill active" data-day="1">Day 1: Arrival & Icons</button>
        <button type="button" class="filter-pill" data-day="2">Day 2: Hidden Gems</button>
        <button type="button" class="filter-pill" data-day="3">Day 3: Departure</button>
      </div>
      <div class="controls-row">
        <input type="text" id="newActTime" class="control-input" placeholder="06:30 PM" style="width:120px" />
        <input type="text" id="newActTitle" class="control-input" placeholder="Add custom activity to this day..." style="flex:1; min-width:200px" />
        <button type="button" class="btn btn-primary" id="addActBtn">+ Add Activity</button>
      </div>
      <div class="timeline-list" id="scheduleTimeline"></div>
    `;

    function renderList() {
      const items = scheduleData[activeDay];
      const listEl = document.getElementById('scheduleTimeline');
      listEl.innerHTML = items
        .map(
          (item, idx) => `
        <div class="timeline-item ${item.done ? 'done' : ''}">
          <div style="display:flex; align-items:center; gap:14px">
            <span class="timeline-time">${item.time}</span>
            <strong>${item.title}</strong>
          </div>
          <button type="button" class="btn ${item.done ? 'btn-blue' : 'btn-outline'} toggle-done-btn" data-idx="${idx}">
            ${item.done ? 'Completed' : 'Mark Done'}
          </button>
        </div>
      `
        )
        .join('');

      listEl.querySelectorAll('.toggle-done-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-idx'));
          scheduleData[activeDay][i].done = !scheduleData[activeDay][i].done;
          renderList();
        });
      });
    }

    document.querySelectorAll('#dayTabs .filter-pill').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#dayTabs .filter-pill').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        activeDay = Number(tab.getAttribute('data-day'));
        renderList();
      });
    });

    document.getElementById('addActBtn').addEventListener('click', () => {
      const time = document.getElementById('newActTime').value.trim() || '03:00 PM';
      const title = document.getElementById('newActTitle').value.trim();
      if (!title) {
        showToast('Enter an activity description first.');
        return;
      }
      scheduleData[activeDay].push({ time, title, done: false });
      document.getElementById('newActTitle').value = '';
      renderList();
      showToast(`Added activity to Day ${activeDay}!`);
    });

    renderList();
  }

  // 10. Route Navigation
  function renderRouteNavigation(container) {
    container.innerHTML = `
      <div class="controls-row">
        <input type="text" id="routeFrom" class="control-input" value="Delhi" placeholder="Origin" />
        <span style="font-weight:800; color:var(--orange-500)">→</span>
        <input type="text" id="routeTo" class="control-input" value="${draft.destination || 'Jaipur'}" placeholder="Destination" />
        <select id="routePref" class="control-select">
          <option value="fastest">Fastest Highway (NE-4)</option>
          <option value="scenic">Scenic Heritage Route</option>
        </select>
        <button type="button" class="btn btn-primary" id="calcRouteBtn">Update Route</button>
      </div>
      <div class="route-visual-box" id="routeVisualBox"></div>
      <div class="timeline-list" id="routeSteps"></div>
    `;

    function updateRoute() {
      const from = document.getElementById('routeFrom').value.trim() || 'Origin';
      const to = document.getElementById('routeTo').value.trim() || 'Destination';
      const pref = document.getElementById('routePref').value;
      const dist = pref === 'fastest' ? '268 km' : '312 km';
      const eta = pref === 'fastest' ? '4h 15m' : '5h 20m';

      document.getElementById('routeVisualBox').innerHTML = `
        <div class="card-meta-row" style="margin-bottom:14px">
          <div>
            <span class="badge badge-blue">${pref === 'fastest' ? 'Expressway Route' : 'Scenic Waypoints'}</span>
            <h3 style="margin-top:6px">${from} → ${to}</h3>
          </div>
          <div class="price-tag">${dist} • ${eta}</div>
        </div>
        <svg viewBox="0 0 600 110" width="100%" height="95" role="img" aria-label="Route path visualization">
          <path d="M 35 75 Q 190 15, 310 60 T 565 45" fill="none" stroke="#006CE4" stroke-width="5" stroke-dasharray="10 6" stroke-linecap="round"/>
          <circle cx="35" cy="75" r="10" fill="#FF7A2F"/>
          <circle cx="310" cy="60" r="8" fill="#006CE4"/>
          <circle cx="565" cy="45" r="10" fill="#16A34A"/>
          <text x="20" y="102" font-size="13" font-weight="700" fill="#062A5E">${from}</text>
          <text x="270" y="92" font-size="12" font-weight="700" fill="#475569">Midway Pit Stop</text>
          <text x="515" y="80" font-size="13" font-weight="700" fill="#062A5E">${to}</text>
        </svg>
      `;

      document.getElementById('routeSteps').innerHTML = `
        <div class="timeline-item"><span class="timeline-time">0 km</span><span>Depart from <strong>${from}</strong> via ring corridor</span></div>
        <div class="timeline-item"><span class="timeline-time">135 km</span><span>Highway Food Plaza & EV/Fuel Pit Stop (20 min break)</span></div>
        <div class="timeline-item done"><span class="timeline-time">${dist}</span><span>Arrive smoothly at <strong>${to}</strong> city center</span></div>
      `;
    }

    document.getElementById('calcRouteBtn').addEventListener('click', updateRoute);
    updateRoute();
  }

  // 11. Famous Local Foods
  function renderLocalFoods(container) {
    container.innerHTML = `<div class="cards-grid-2">${FEATURE_DATA.foods
      .map(
        (f) => `
      <article class="info-card">
        <img class="card-thumb" src="${f.image}" alt="${f.name}" />
        <div class="info-card-body">
          <div class="card-meta-row">
            <span class="badge badge-orange">${f.city}</span>
            <span class="badge badge-blue">${f.tag}</span>
          </div>
          <h3>${f.name}</h3>
          <p style="font-size:0.86rem; color:var(--slate-600)">Flavor Profile: ${f.spice}</p>
          <div class="card-meta-row" style="margin-top:auto; padding-top:8px">
            <span class="price-tag">Avg ${f.price}</span>
            <button type="button" class="btn btn-outline food-btn" data-name="${f.name}">Add to Food Trail</button>
          </div>
        </div>
      </article>
    `
      )
      .join('')}</div>`;
    container.querySelectorAll('.food-btn').forEach((b) =>
      b.addEventListener('click', () =>
        showToast(`Added ${b.getAttribute('data-name')} to your food checklist!`)
      )
    );
  }

  // 12. Language Translator
  function renderTranslator(container) {
    container.innerHTML = `
      <div class="translator-grid">
        <div class="translator-box">
          <div class="card-meta-row">
            <span class="badge badge-blue">English (Input)</span>
          </div>
          <textarea id="transInput" placeholder="Type a phrase or click a quick travel card below...">Hello, how are you?</textarea>
        </div>
        <div class="translator-box" style="background:var(--blue-50); border-color:var(--blue-100)">
          <div class="card-meta-row">
            <select id="transLang" class="control-select" style="padding:5px 10px">
              <option value="hi">Hindi (हिन्दी)</option>
              <option value="es">Spanish (Español)</option>
              <option value="fr">French (Français)</option>
              <option value="ja">Japanese (日本語)</option>
            </select>
            <button type="button" class="btn btn-primary" id="speakBtn" style="padding:6px 14px; font-size:0.8rem">Speak</button>
          </div>
          <textarea id="transOutput" readonly></textarea>
        </div>
      </div>
      <h3 style="margin-bottom:12px; color:var(--blue-900)">Quick Essential Travel Phrases</h3>
      <div class="cards-grid-3" id="phraseCards"></div>
    `;

    const inputEl = document.getElementById('transInput');
    const langEl = document.getElementById('transLang');
    const outputEl = document.getElementById('transOutput');

    function translate() {
      const text = inputEl.value.trim().toLowerCase();
      const lang = langEl.value;
      const match = FEATURE_DATA.phrases.find((p) => p.en.toLowerCase() === text);
      if (match) {
        outputEl.value = match[lang];
      } else if (!text) {
        outputEl.value = '';
      } else {
        const labels = { hi: 'Hindi', es: 'Spanish', fr: 'French', ja: 'Japanese' };
        outputEl.value = `[${labels[lang]} Phrasebook Preview] "${inputEl.value}" — Select an essential phrase card below for instant verified translation.`;
      }
    }

    document.getElementById('phraseCards').innerHTML = FEATURE_DATA.phrases
      .map(
        (p, i) => `
      <button type="button" class="info-card" style="padding:14px; text-align:left; cursor:pointer" data-pidx="${i}">
        <span class="badge badge-orange" style="align-self:flex-start; margin-bottom:6px">${p.cat}</span>
        <strong style="font-size:0.92rem; color:var(--blue-900)">${p.en}</strong>
      </button>
    `
      )
      .join('');

    document.querySelectorAll('[data-pidx]').forEach((card) => {
      card.addEventListener('click', () => {
        const p = FEATURE_DATA.phrases[Number(card.getAttribute('data-pidx'))];
        inputEl.value = p.en;
        translate();
      });
    });

    document.getElementById('speakBtn').addEventListener('click', () => {
      if ('speechSynthesis' in window && outputEl.value) {
        const utter = new SpeechSynthesisUtterance(outputEl.value.split('(')[0]);
        window.speechSynthesis.speak(utter);
      } else {
        showToast('Audio preview played!');
      }
    });

    inputEl.addEventListener('input', translate);
    langEl.addEventListener('change', translate);
    translate();
  }

  // 13. Place History & Information
  function renderPlaceHistory(container) {
    container.innerHTML = `<div class="timeline-list">${FEATURE_DATA.history
      .map(
        (h) => `
      <article class="info-card" style="padding:20px">
        <div class="card-meta-row" style="margin-bottom:8px">
          <h3 style="color:var(--blue-900)">${h.place}</h3>
          <span class="badge badge-orange">${h.era}</span>
        </div>
        <ul style="padding-left:18px; color:var(--slate-700); font-size:0.9rem; margin-bottom:10px">
          ${h.highlights.map((item) => `<li style="margin-bottom:4px">${item}</li>`).join('')}
        </ul>
        <div style="background:var(--blue-50); padding:10px 14px; border-radius:10px; font-size:0.86rem; color:var(--blue-900)">
          <strong>Traveler Etiquette:</strong> ${h.etiquette}
        </div>
      </article>
    `
      )
      .join('')}</div>`;
  }

  // 14. Estimated Trip Expenses
  function renderExpenseEstimator(container) {
    container.innerHTML = `
      <div class="controls-row">
        <div>
          <label style="display:block; font-size:0.75rem; font-weight:700; color:var(--slate-500)">TRAVELERS</label>
          <input type="number" id="exPeople" class="control-input" min="1" value="${Number(draft.travelers) || 2}" style="width:95px" />
        </div>
        <div>
          <label style="display:block; font-size:0.75rem; font-weight:700; color:var(--slate-500)">STAY (₹)</label>
          <input type="number" id="exStay" class="control-input" min="0" step="500" value="9500" style="width:125px" />
        </div>
        <div>
          <label style="display:block; font-size:0.75rem; font-weight:700; color:var(--slate-500)">TRANSIT & RENTALS (₹)</label>
          <input type="number" id="exTransit" class="control-input" min="0" step="500" value="5400" style="width:140px" />
        </div>
        <div>
          <label style="display:block; font-size:0.75rem; font-weight:700; color:var(--slate-500)">FOOD & DINING (₹)</label>
          <input type="number" id="exFood" class="control-input" min="0" step="500" value="4800" style="width:125px" />
        </div>
        <div>
          <label style="display:block; font-size:0.75rem; font-weight:700; color:var(--slate-500)">ACTIVITIES (₹)</label>
          <input type="number" id="exAct" class="control-input" min="0" step="500" value="2800" style="width:125px" />
        </div>
      </div>
      <div class="kpi-row" id="exKpis"></div>
      <div class="breakdown-list" id="exBreakdown"></div>
    `;

    const ids = ['exPeople', 'exStay', 'exTransit', 'exFood', 'exAct'];

    function updateExpenses() {
      const people = Math.max(1, Number(document.getElementById('exPeople').value) || 1);
      const stay = Math.max(0, Number(document.getElementById('exStay').value) || 0);
      const transit = Math.max(0, Number(document.getElementById('exTransit').value) || 0);
      const food = Math.max(0, Number(document.getElementById('exFood').value) || 0);
      const act = Math.max(0, Number(document.getElementById('exAct').value) || 0);

      const subtotal = stay + transit + food + act;
      const buffer = Math.round(subtotal * 0.1);
      const grandTotal = subtotal + buffer;
      const perPerson = Math.round(grandTotal / people);

      document.getElementById('exKpis').innerHTML = `
        <div class="kpi-box"><small>Estimated Total</small><strong>₹${grandTotal.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box orange"><small>Per Person Split</small><strong>₹${perPerson.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box"><small>10% Safety Buffer</small><strong>₹${buffer.toLocaleString('en-IN')}</strong></div>
        <div class="kpi-box orange"><small>Group Size</small><strong>${people} Traveler(s)</strong></div>
      `;

      const rows = [
        { label: 'Hotels & Stays', val: stay },
        { label: 'Bus, Train & Rentals', val: transit },
        { label: 'Restaurants & Local Foods', val: food },
        { label: 'Sightseeing & Activities', val: act },
        { label: 'Emergency Buffer (10%)', val: buffer }
      ];

      document.getElementById('exBreakdown').innerHTML = rows
        .map((r) => {
          const pct = grandTotal ? Math.round((r.val / grandTotal) * 100) : 0;
          return `
          <div>
            <div class="breakdown-item-head">
              <span>${r.label}</span>
              <span>₹${r.val.toLocaleString('en-IN')} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
        })
        .join('');
    }

    ids.forEach((id) => document.getElementById(id).addEventListener('input', updateExpenses));
    updateExpenses();
  }

  renderSidebar();
  renderFeatureStage();
});
