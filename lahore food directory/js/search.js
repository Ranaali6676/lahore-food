// ============================================================
// search.js — Search bar + category filter logic
// Works on any page that has a search bar and filter chips.
// ============================================================

// This function is called once per page with that page's data array.
// It builds the cards, sets up the search bar, and filter buttons.
function initSearchAndFilter(dataArray, renderFn, containerSelector) {

  const searchInput     = document.getElementById('searchInput');
  const filterChips     = document.querySelectorAll('.filter-chip');
  const noResults       = document.getElementById('noResults');
  const resultsCount    = document.getElementById('resultsCount');
  const cardsContainer  = document.querySelector(containerSelector);

  if (!cardsContainer) return;

  // Current active filter category
  let activeCategory = 'All';
  let searchQuery    = '';

  // ── RENDER ───────────────────────────────────────────────
  // Filters the data and re-renders the cards grid
  function render() {
    let filtered = dataArray;

    // Apply search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(function (item) {
        return (
          item.name.toLowerCase().includes(q)         ||
          item.description.toLowerCase().includes(q)  ||
          item.category.toLowerCase().includes(q)     ||
          item.address.toLowerCase().includes(q)      ||
          (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
        );
      });
    }

    // Apply category filter
    if (activeCategory !== 'All') {
      filtered = filtered.filter(function (item) {
        return item.category === activeCategory ||
               (item.tags && item.tags.includes(activeCategory));
      });
    }

    // Render the matching cards
    cardsContainer.innerHTML = filtered.map(renderFn).join('');

    // Show/hide "no results" message
    if (noResults) {
      noResults.classList.toggle('visible', filtered.length === 0);
    }

    // Update results count text
    if (resultsCount) {
      resultsCount.innerHTML =
        'Showing <span>' + filtered.length + '</span> of <span>' +
        dataArray.length + '</span> listings';
    }
  }

  // ── SEARCH INPUT ─────────────────────────────────────────
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = this.value;
      render();
    });
  }

  // ── FILTER CHIPS ─────────────────────────────────────────
  filterChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      // Remove active class from all chips
      filterChips.forEach(c => c.classList.remove('active'));
      // Add active class to clicked chip
      this.classList.add('active');
      activeCategory = this.dataset.filter;
      render();
    });
  });

  // ── INITIAL RENDER ───────────────────────────────────────
  render();
}

// ── STAR RATING HELPER ───────────────────────────────────
// Converts a number like 4.3 into filled/empty star HTML
function renderStars(rating) {
  const full    = Math.floor(rating);           // Number of filled stars
  const hasHalf = (rating % 1) >= 0.5;         // Whether to show half star
  const empty   = 5 - full - (hasHalf ? 1 : 0); // Number of empty stars
  let html = '';

  for (let i = 0; i < full;    i++) html += '<span class="star-filled">★</span>';
  if (hasHalf)                      html += '<span class="star-filled" style="opacity:0.5">★</span>';
  for (let i = 0; i < empty;   i++) html += '<span class="star-empty">☆</span>';

  return html;
}

// ── CARD HTML BUILDER ────────────────────────────────────
// Takes one business object and returns the HTML card string
function buildCard(item) {
  // Build the meta rows (address, phone, website, hours)
  let metaHTML = `
    <div class="biz-card__meta-row">
      <span class="meta-icon">📍</span>
      <span>${item.address}</span>
    </div>
  `;

  if (item.phone) {
    metaHTML += `
      <div class="biz-card__meta-row">
        <span class="meta-icon">📞</span>
        <a href="tel:${item.phone}" style="color:inherit">${item.phone}</a>
      </div>
    `;
  }

  if (item.hours) {
    metaHTML += `
      <div class="biz-card__meta-row">
        <span class="meta-icon">🕐</span>
        <span>${item.hours}</span>
      </div>
    `;
  }

  if (item.website) {
    metaHTML += `
      <div class="biz-card__meta-row">
        <span class="meta-icon">🌐</span>
        <a href="${item.website}" target="_blank" rel="noopener"
           style="color:var(--color-saffron); font-weight:500">
          Visit Website ↗
        </a>
      </div>
    `;
  }

  // Build tags
  const tagsHTML = item.tags
    ? item.tags.map(t => `<span class="biz-card__tag">${t}</span>`).join('')
    : '';

  // Build footer buttons
  const mapEmbed  = item.mapEmbed  ? item.mapEmbed.replace(/"/g, '&quot;') : '';
  const mapButton = mapEmbed
    ? `<button class="btn btn--primary btn--sm" onclick="openMapModal('${item.name.replace(/'/g,"\\'")}','${mapEmbed}')">
         📍 View Map
       </button>`
    : '';

  const directionsBtn = item.mapLink
    ? `<a href="${item.mapLink}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">
         🗺 Directions
       </a>`
    : '';

  return `
    <article class="biz-card" data-id="${item.id}">
      <div class="biz-card__image-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80'">
        <span class="biz-card__category-badge">${item.category}</span>
        <span class="biz-card__rating-badge">
          <span class="star-icon">★</span> ${item.rating}
        </span>
      </div>
      <div class="biz-card__body">
        <h3 class="biz-card__name">${item.name}</h3>
        <p class="biz-card__desc">${item.description}</p>
        <div class="biz-card__meta">${metaHTML}</div>
        <div class="biz-card__tags">${tagsHTML}</div>
      </div>
      <div class="reviews-bar">
        <div class="reviews-bar__title">Rating & Reviews</div>
        <div class="reviews-bar__stars">
          ${renderStars(item.rating)}
          <span class="reviews-bar__count">${item.rating}/5 (${item.reviews.toLocaleString()} reviews)</span>
        </div>
      </div>
      <div class="biz-card__footer">
        ${mapButton}
        ${directionsBtn}
      </div>
    </article>
  `;
}