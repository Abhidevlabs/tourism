/* ==========================================================================
   SOLARA — Interactive Client Logic
   Filtering, live search, destination modal, saved trips drawer,
   tabbed sample itinerary, newsletter & inquiry forms, scroll reveals.
   ========================================================================== */

const DESTINATIONS = [
  {
    id: 'amalfi',
    name: 'Amalfi Coast, Italy',
    region: 'Campania · Mediterranean',
    category: 'Coastal',
    bestSeasons: ['Spring', 'Summer', 'Autumn'],
    duration: '7 Days',
    price: 2450,
    rating: '4.97',
    image: 'assets/amalfi.jpg',
    summary: 'Cliffside lemon groves, pastel fishing villages, and wooden boat sails along the Tyrrhenian Sea.',
    description: 'Drift between Positano, Ravello, and quiet Capri coves in a rhythm tuned to golden light. Stay inside terraced historic villas, taste heirloom tomatoes harvested that morning, and cruise hidden grottos far from ferry crowds.',
    highlights: [
      'Private wooden gozzo charter to Capri',
      'Sunset tasting menu on a Ravello terrace',
      'Guided walk through fragrant lemon groves',
      'Boutique sea-view suite with private balcony'
    ]
  },
  {
    id: 'kyoto',
    name: 'Kyoto, Japan',
    region: 'Kansai · Honshu',
    category: 'Cultural',
    bestSeasons: ['Spring', 'Autumn'],
    duration: '6 Days',
    price: 2890,
    rating: '4.99',
    image: 'assets/kyoto.jpg',
    summary: 'Quiet cedar temples, mossy stone pathways, lantern-lit alleys, and crimson autumn maples.',
    description: 'Experience Japan’s cultural heart before the city wakes. Walk Arashiyama bamboo groves at first light, sip ceremonial matcha with a fifth-generation tea master, and unwind inside a private cedar-bath machiya townhouse.',
    highlights: [
      'Private dawn temple meditation & garden walk',
      'Intimate kaiseki dinner in a Gion townhouse',
      'Traditional tea ceremony with master host',
      'Artisan ceramics studio visit in Higashiyama'
    ]
  },
  {
    id: 'alps',
    name: 'Zermatt, Swiss Alps',
    region: 'Valais · Switzerland',
    category: 'Alpine',
    bestSeasons: ['Summer', 'Autumn', 'Winter'],
    duration: '5 Days',
    price: 2680,
    rating: '4.96',
    image: 'assets/alps.jpg',
    summary: 'Glacial ridges, mirror-still alpine lakes, timber chalets, and panoramic mountain rail journeys.',
    description: 'Wake directly beneath the Matterhorn in a car-free village wrapped in crisp pine air. Whether hiking wildflower meadows in July or gliding across velvet winter powder, every evening ends by a crackling stone hearth.',
    highlights: [
      'First-class panoramic Gornergrat rail ascent',
      'Private sunrise breakfast facing the Matterhorn',
      'Alpine spa & cedar sauna overlooking peaks',
      'Guided ridge hike with local mountain host'
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini, Greece',
    region: 'Cyclades · Aegean Sea',
    category: 'Coastal',
    bestSeasons: ['Spring', 'Summer', 'Autumn'],
    duration: '5 Days',
    price: 2190,
    rating: '4.94',
    image: 'assets/santorini.jpg',
    summary: 'Whitewashed caldera terraces, volcanic vineyards, and deep indigo sunset sails.',
    description: 'Discover the quieter, sculptural side of Santorini beyond the postcard cliffs. Stay in serene cave suites overlooking the Aegean, sample crisp Assyrtiko wines grown in volcanic ash, and sail around dormant calderas at dusk.',
    highlights: [
      'Catamaran sunset sail through the caldera',
      'Private volcanic vineyard & cellar tasting',
      'Cave-suite stay with heated plunge pool',
      'Scenic coastal footpath from Fira to Oia'
    ]
  },
  {
    id: 'morocco',
    name: 'Marrakech & Sahara, Morocco',
    region: 'Atlas & Erg Chebbi',
    category: 'Desert',
    bestSeasons: ['Spring', 'Autumn', 'Winter'],
    duration: '7 Days',
    price: 1980,
    rating: '4.95',
    image: 'assets/morocco.jpg',
    summary: 'Rose-gold riads, fragrant spice souks, Atlas passes, and lantern-lit desert dunes.',
    description: 'Trace ancient caravan routes from the tiled courtyards of Marrakech across the High Atlas peaks into sweeping Saharan silence. Enjoy mint tea on warm carpets as the dunes shift from apricot to deep indigo under a canopy of stars.',
    highlights: [
      'Private suite in a restored Marrakech riad',
      'Overnight luxury canvas camp under desert stars',
      'Sunset camel trek across Erg Chebbi dunes',
      'Market-to-table Moroccan cooking afternoon'
    ]
  },
  {
    id: 'iceland',
    name: 'Iceland Highlands',
    region: 'South Coast & Fjords',
    category: 'Alpine',
    bestSeasons: ['Summer', 'Autumn', 'Winter'],
    duration: '6 Days',
    price: 2740,
    rating: '4.97',
    image: 'assets/iceland.jpg',
    summary: 'Misty emerald canyons, black-sand coastlines, geothermal lagoons, and northern twilight skies.',
    description: 'Journey through elemental landscapes sculpted by fire and ice. Drive quiet coastal routes with a private naturalist, soak in steaming mineral springs nestled in mossy lava fields, and retreat to minimalist Nordic glass lodges.',
    highlights: [
      'Private mineral lagoon soak at twilight',
      'Guided glacier hike & hidden waterfall trail',
      'Architectural Nordic glass cabin stay',
      'Seasonal aurora chase with astronomer guide'
    ]
  }
];

const ITINERARY_PLANS = {
  3: {
    meta: '3 Days · Long Weekend · Boutique Stay',
    price: '$1,890',
    items: [
      { day: 'Day 01', title: 'Arrival in Positano & Golden Hour', desc: 'Private coastal transfer from Naples, welcome espresso on your cliffside terrace, and sunset aperitivo above the water.' },
      { day: 'Day 02', title: 'Capri by Wooden Gozzo', desc: 'Full-day private boat charter around Faraglioni stacks, swimming in quiet turquoise coves, and seaside lunch at Marina Piccola.' },
      { day: 'Day 03', title: 'Ravello Gardens & Farewell Table', desc: 'Morning walk through Villa Cimbrone’s cypress gardens before an unhurried lemon-infused tasting lunch overlooking the gulf.' }
    ]
  },
  5: {
    meta: '5 Days · Private Transfers · Boutique Villas',
    price: '$2,450',
    items: [
      { day: 'Day 01', title: 'Check-In Above the Tyrrhenian', desc: 'Seamless arrival along the Amalfi Drive, candlelit welcome dinner overlooking twinkling harbor boats.' },
      { day: 'Day 02', title: 'Path of the Gods & Lemon Groves', desc: 'Morning ridge walk with panoramic coastal views followed by a family-run farm lunch and limoncello cellar visit.' },
      { day: 'Day 03', title: 'Hidden Coves of Capri', desc: 'Skip the ferry crowds aboard your restored wooden boat with time to wander Anacapri’s artisan lanes.' },
      { day: 'Day 04', title: 'Ravello Music & Cliffside Spa', desc: 'Unhurried morning swim, botanical terrace strolls, and a private sunset vineyard pairing.' },
      { day: 'Day 05', title: 'Slow Coastal Morning & Departure', desc: 'Breakfast beneath bougainvillea, linen boutique shopping, and private driver to Naples station or airport.' }
    ]
  },
  7: {
    meta: '7 Days · Slow Immersion · Two Iconic Stays',
    price: '$3,180',
    items: [
      { day: 'Day 01–02', title: 'Positano Cliffside Sanctuary', desc: 'Settle into Mediterranean pace with sunlit terrace mornings, ceramic workshops, and an intimate harbourfront dinner.' },
      { day: 'Day 03', title: 'Amalfi Paper Mills & Ravello', desc: 'Discover historic artisanal paper crafting, cathedral cloisters, and elevated hillside gardens in peaceful Ravello.' },
      { day: 'Day 04', title: 'Private Sailing to Li Galli & Capri', desc: 'Glide across mirror-blue water to mythic islets for swimming, snorkeling, and fresh grilled sea bass ashore.' },
      { day: 'Day 05–06', title: 'Ischia Thermal Gardens & Vineyards', desc: 'Transfer to lush volcanic Ischia for cliffside geothermal pools, coastal castles, and sunset wine tastings.' },
      { day: 'Day 07', title: 'Final Espresso & Homeward Transfer', desc: 'Gentle morning sea breeze, farewell pastries, and effortless door-to-door departure logistics.' }
    ]
  }
};

// State
let activeCategory = 'all';
let activeSeason = 'all';
let searchQuery = '';
let guestCount = 2;
let savedIds = loadSavedIds();

function loadSavedIds() {
  try {
    const raw = localStorage.getItem('solara_saved_trips');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedIds() {
  try {
    localStorage.setItem('solara_saved_trips', JSON.stringify(savedIds));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

// DOM References
const siteHeader = document.getElementById('siteHeader');
const heroImg = document.getElementById('heroImg');
const destinationsGrid = document.getElementById('destinationsGrid');
const emptyState = document.getElementById('emptyState');
const activeFiltersBar = document.getElementById('activeFiltersBar');
const resultsSummary = document.getElementById('resultsSummary');
const savedCountEl = document.getElementById('savedCount');
const drawerItems = document.getElementById('drawerItems');
const drawerFooter = document.getElementById('drawerFooter');
const drawerGuestCount = document.getElementById('drawerGuestCount');
const drawerTotalPrice = document.getElementById('drawerTotalPrice');
const toastEl = document.getElementById('toast');

// Helpers
const formatMoney = (amount) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// Header Scroll + Subtle Hero Parallax
function handleScroll() {
  const y = window.scrollY;
  siteHeader.classList.toggle('scrolled', y > 48);
  if (heroImg && y < window.innerHeight * 1.2) {
    heroImg.style.transform = `translateY(${y * 0.14}px) scale(1.02)`;
  }
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

function closeMobileNav() {
  mobileMenuBtn.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden', 'true');
}

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  mobileMenuBtn.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileNav.setAttribute('aria-hidden', String(!isOpen));
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

// Destinations Rendering & Filtering
function getFilteredDestinations() {
  return DESTINATIONS.filter((dest) => {
    const matchesCat = activeCategory === 'all' || dest.category === activeCategory;
    const matchesSeason = activeSeason === 'all' || dest.bestSeasons.includes(activeSeason);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.region.toLowerCase().includes(q) ||
      dest.summary.toLowerCase().includes(q) ||
      dest.category.toLowerCase().includes(q);
    return matchesCat && matchesSeason && matchesQuery;
  });
}

function renderDestinations() {
  const list = getFilteredDestinations();
  const hasFilters = activeCategory !== 'all' || activeSeason !== 'all' || searchQuery.trim() !== '';

  activeFiltersBar.hidden = !hasFilters;
  if (hasFilters) {
    resultsSummary.textContent = `Showing ${list.length} of ${DESTINATIONS.length} curated journeys`;
  }

  emptyState.hidden = list.length > 0;
  destinationsGrid.innerHTML = list
    .map((dest) => {
      const isSaved = savedIds.includes(dest.id);
      return `
        <article class="dest-card reveal visible">
          <div class="dest-img-wrap" data-view-detail="${dest.id}">
            <img src="${dest.image}" alt="${dest.name}" loading="lazy" />
            <span class="dest-tag">${dest.category}</span>
            <button
              class="heart-btn ${isSaved ? 'saved' : ''}"
              type="button"
              data-toggle-save="${dest.id}"
              aria-label="${isSaved ? 'Remove' : 'Save'} ${dest.name}"
              aria-pressed="${isSaved}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
          <div class="dest-body">
            <div class="dest-meta-top">
              <span>${dest.region} &middot; ${dest.duration}</span>
              <span class="dest-rating"><span>&#9733;</span> ${dest.rating}</span>
            </div>
            <h3 class="dest-title" data-view-detail="${dest.id}">${dest.name}</h3>
            <p class="dest-desc">${dest.summary}</p>
            <div class="dest-footer">
              <div class="dest-price">
                <small>From per guest</small>
                <strong>${formatMoney(dest.price)}</strong>
              </div>
              <button class="btn btn-outline btn-sm" type="button" data-view-detail="${dest.id}">
                View Journey
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function syncCategoryPills() {
  document.querySelectorAll('.filter-pills .pill').forEach((pill) => {
    const isMatch = pill.dataset.filter === activeCategory;
    pill.classList.toggle('active', isMatch);
    pill.setAttribute('aria-selected', String(isMatch));
  });
}

function resetAllFilters() {
  activeCategory = 'all';
  activeSeason = 'all';
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('seasonSelect').value = 'all';
  document.getElementById('styleSelect').value = 'all';
  syncCategoryPills();
  renderDestinations();
}

// Category Pill Clicks
document.querySelectorAll('.filter-pills .pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    activeCategory = pill.dataset.filter;
    document.getElementById('styleSelect').value = activeCategory;
    syncCategoryPills();
    renderDestinations();
  });
});

// Footer quick filters
document.querySelectorAll('[data-quick-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    activeCategory = link.dataset.quickFilter;
    document.getElementById('styleSelect').value = activeCategory;
    syncCategoryPills();
    renderDestinations();
  });
});

// Hero Search Form
document.getElementById('heroSearchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  searchQuery = document.getElementById('searchInput').value;
  activeSeason = document.getElementById('seasonSelect').value;
  activeCategory = document.getElementById('styleSelect').value;
  syncCategoryPills();
  renderDestinations();
  document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

// Save / Shortlist Management
function toggleSave(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
    showToast(`Removed ${dest.name} from saved trips`);
  } else {
    savedIds.push(id);
    showToast(`Saved ${dest.name} to your shortlist`);
  }
  persistSavedIds();
  renderSavedDrawer();
  renderDestinations();
}

function renderSavedDrawer() {
  savedCountEl.textContent = String(savedIds.length);
  const savedItems = DESTINATIONS.filter((d) => savedIds.includes(d.id));

  if (savedItems.length === 0) {
    drawerItems.innerHTML = `
      <div class="drawer-empty">
        <h3>Your shortlist is quiet</h3>
        <p>Tap the heart on any destination to compare journeys and estimate your trip total.</p>
      </div>
    `;
    drawerFooter.hidden = true;
    return;
  }

  drawerFooter.hidden = false;
  drawerGuestCount.textContent = String(guestCount);

  const perGuestSum = savedItems.reduce((sum, item) => sum + item.price, 0);
  drawerTotalPrice.textContent = formatMoney(perGuestSum * guestCount);

  drawerItems.innerHTML = savedItems
    .map(
      (item) => `
      <div class="saved-item">
        <div class="saved-item-img">
          <img src="${item.image}" alt="${item.name}" />
        </div>
        <div>
          <h4>${item.name}</h4>
          <p>${item.duration} &middot; ${item.bestSeasons.join(', ')}</p>
          <strong>${formatMoney(item.price)} / guest</strong>
        </div>
        <button class="remove-item-btn" type="button" data-remove-saved="${item.id}" aria-label="Remove ${item.name}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    `
    )
    .join('');
}

// Destination Grid Delegated Events
destinationsGrid.addEventListener('click', (e) => {
  const saveBtn = e.target.closest('[data-toggle-save]');
  if (saveBtn) {
    e.stopPropagation();
    toggleSave(saveBtn.dataset.toggleSave);
    return;
  }
  const detailTrigger = e.target.closest('[data-view-detail]');
  if (detailTrigger) {
    openDetailModal(detailTrigger.dataset.viewDetail);
  }
});

// Modals & Drawer Helpers
function openOverlay(el) {
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeOverlay(el) {
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal-backdrop.open, .drawer-backdrop.open')) {
    document.body.classList.remove('modal-open');
  }
}

const detailModal = document.getElementById('detailModal');
const detailModalBody = document.getElementById('detailModalBody');

function openDetailModal(id) {
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return;
  const isSaved = savedIds.includes(dest.id);

  detailModalBody.innerHTML = `
    <div class="detail-hero">
      <img src="${dest.image}" alt="${dest.name}" />
    </div>
    <div class="detail-body">
      <div class="detail-top-meta">
        <span>${dest.category}</span>
        <span>&middot;</span>
        <span>${dest.region}</span>
        <span>&middot;</span>
        <span>Best in ${dest.bestSeasons.join(', ')}</span>
        <span>&middot;</span>
        <span>&#9733; ${dest.rating}</span>
      </div>
      <h2 id="detailModalTitle">${dest.name}</h2>
      <p class="detail-desc">${dest.description}</p>
      <div class="detail-highlights">
        ${dest.highlights
          .map(
            (h) => `
          <div class="highlight-item">
            <span class="highlight-dot" aria-hidden="true"></span>
            <span>${h}</span>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="detail-actions">
        <div>
          <span class="price-label">${dest.duration} &middot; Estimated from</span>
          <strong class="price-value">${formatMoney(dest.price)} <small>/ guest</small></strong>
        </div>
        <div class="detail-btn-group">
          <button type="button" class="btn btn-outline" id="detailSaveBtn" data-id="${dest.id}">
            ${isSaved ? 'Saved in Shortlist' : 'Save to Shortlist'}
          </button>
          <button type="button" class="btn btn-primary" id="detailPlanBtn" data-dest="${dest.name}">
            Plan This Journey
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('detailSaveBtn').addEventListener('click', (e) => {
    toggleSave(dest.id);
    const nowSaved = savedIds.includes(dest.id);
    e.currentTarget.textContent = nowSaved ? 'Saved in Shortlist' : 'Save to Shortlist';
  });

  document.getElementById('detailPlanBtn').addEventListener('click', () => {
    closeOverlay(detailModal);
    openPlanModal(dest.name);
  });

  openOverlay(detailModal);
}

// Plan a Trip Modal
const planModal = document.getElementById('planModal');
const planFormWrap = document.getElementById('planFormWrap');
const planConfirmation = document.getElementById('planConfirmation');
const planTripForm = document.getElementById('planTripForm');
const planDestination = document.getElementById('planDestination');

function openPlanModal(preselectName) {
  planFormWrap.hidden = false;
  planConfirmation.hidden = true;
  if (preselectName) {
    const match = Array.from(planDestination.options).find((o) =>
      o.value.toLowerCase().includes(preselectName.toLowerCase().split(',')[0])
    );
    if (match) planDestination.value = match.value;
  }
  openOverlay(planModal);
}

document.getElementById('openPlanModalBtn').addEventListener('click', () => openPlanModal());
document.getElementById('mobilePlanBtn').addEventListener('click', () => {
  closeMobileNav();
  openPlanModal();
});

document.querySelectorAll('[data-open-plan]').forEach((btn) => {
  btn.addEventListener('click', () => openPlanModal(btn.dataset.openPlan));
});

planTripForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('planName').value.trim();
  const dest = planDestination.value;
  const guests = document.getElementById('planGuests').value;

  document.getElementById('planConfirmText').textContent =
    `Thank you, ${name}. A Solara destination specialist is crafting a tailored ${guests}-guest draft for ${dest} and will reply within 24 hours.`;

  planFormWrap.hidden = true;
  planConfirmation.hidden = false;
  planTripForm.reset();
});

// Drawer Events
const tripDrawer = document.getElementById('tripDrawer');
document.getElementById('openDrawerBtn').addEventListener('click', () => openOverlay(tripDrawer));
document.getElementById('closeDrawerBtn').addEventListener('click', () => closeOverlay(tripDrawer));

drawerItems.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('[data-remove-saved]');
  if (removeBtn) toggleSave(removeBtn.dataset.removeSaved);
});

document.getElementById('decGuestBtn').addEventListener('click', () => {
  if (guestCount > 1) {
    guestCount -= 1;
    renderSavedDrawer();
  }
});

document.getElementById('incGuestBtn').addEventListener('click', () => {
  if (guestCount < 12) {
    guestCount += 1;
    renderSavedDrawer();
  }
});

document.getElementById('drawerPlanBtn').addEventListener('click', () => {
  const firstSaved = DESTINATIONS.find((d) => savedIds.includes(d.id));
  closeOverlay(tripDrawer);
  openPlanModal(firstSaved ? firstSaved.name : undefined);
});

// Close Modals & Drawer on Backdrop or Close Button or Escape
document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.closeModal);
    if (target) closeOverlay(target);
  });
});

[detailModal, planModal, tripDrawer].forEach((overlay) => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeOverlay(overlay);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    [detailModal, planModal, tripDrawer].forEach(closeOverlay);
    closeMobileNav();
  }
});

// Tabbed Featured Itinerary
const itineraryTimeline = document.getElementById('itineraryTimeline');
const itineraryPrice = document.getElementById('itineraryPrice');
const itineraryMeta = document.getElementById('itineraryMeta');

function renderItinerary(days) {
  const plan = ITINERARY_PLANS[days] || ITINERARY_PLANS[3];
  itineraryMeta.textContent = plan.meta;
  itineraryPrice.innerHTML = `${plan.price} <small>/ guest</small>`;
  itineraryTimeline.innerHTML = plan.items
    .map(
      (item) => `
      <li class="timeline-item">
        <span class="timeline-day">${item.day}</span>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </li>
    `
    )
    .join('');
}

document.querySelectorAll('.duration-tabs .tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.duration-tabs .tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderItinerary(Number(btn.dataset.days));
  });
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterMessage = document.getElementById('newsletterMessage');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = newsletterEmail.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  newsletterMessage.classList.remove('success', 'error');

  if (!valid) {
    newsletterMessage.textContent = 'Please enter a valid email address.';
    newsletterMessage.classList.add('error');
    newsletterEmail.focus();
    return;
  }

  newsletterMessage.textContent = `Welcome aboard — seasonal dispatches will arrive at ${value}.`;
  newsletterMessage.classList.add('success');
  newsletterForm.reset();
  showToast('Subscribed to Solara Seasonal Dispatches');
});

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initialize
renderDestinations();
renderSavedDrawer();
renderItinerary(3);
