// ==========================================================================
// RENTAL PAY — PROPERTY MARKETPLACE LISTINGS, SEARCH & FAVORITES
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const { propertiesAPI, favoritesAPI, getToken } = window.RentalPayAPI;

  const propertyGrid = document.querySelector('#propertyGrid');
  const emptyState = document.querySelector('#emptyState');
  const marketSearchInput = document.querySelector('#marketSearchInput');
  const filterPrice = document.querySelector('#filterPrice');
  const filterBhk = document.querySelector('#filterBhk');
  const sortListings = document.querySelector('#sortListings');
  const marketplaceSearchForm = document.querySelector('#marketplaceSearchForm');
  const heroSearchForm = document.querySelector('#heroSearchForm');

  function renderPropertyCard(p) {
    const mainImg = p.images?.find((i) => i.image_type === 'MAIN')?.image_url || p.images?.[0]?.image_url || '/assets/images/house-image/k1.jpg';
    const card = document.createElement('article');
    card.className = 'card-s';
    card.innerHTML = `
      <div class="card-media">
        <img src="${mainImg}" alt="${p.title}" loading="lazy" />
        <span class="card-badge-status">${p.status || 'AVAILABLE'}</span>
        <button class="card-fav-btn ${p.is_favorite ? 'active' : ''}" data-id="${p.id}" type="button" aria-label="Save property to favorites">
          <i class="fa-${p.is_favorite ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="info">
        <div class="card-price-row">
          <div class="card-price">$${Number(p.monthly_rent)} <span>/ month</span></div>
          <span class="card-type-pill">${p.property_type || 'Apartment'}</span>
        </div>
        <h1>${p.title}</h1>
        <p class="card-loc"><i class="fa-solid fa-location-dot"></i> ${p.address}</p>
        <div class="card-meta-row">
          <span><i class="fa-solid fa-bed"></i> ${p.bhk}</span>
          <span><i class="fa-solid fa-stairs"></i> ${p.floor || 'Ground'}</span>
          <span><i class="fa-solid fa-user-check"></i> ${p.owner?.full_name || 'Owner'}</span>
        </div>
        <a href="/pages/property-details.html?id=${p.id}" class="btn">View Details <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    `;
    return card;
  }

  async function loadProperties() {
    if (!propertyGrid) return;
    try {
      const data = await propertiesAPI.list({
        search: marketSearchInput?.value.trim(),
        maxPrice: filterPrice?.value,
        bhk: filterBhk?.value,
        sort: sortListings?.value || 'latest',
      });

      propertyGrid.innerHTML = '';
      if (!data.properties || data.properties.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      data.properties.forEach((prop) => {
        propertyGrid.appendChild(renderPropertyCard(prop));
      });
    } catch (err) {
      propertyGrid.innerHTML = '';
      if (emptyState) {
        emptyState.style.display = 'block';
        const h3 = emptyState.querySelector('h3');
        const p = emptyState.querySelector('p');
        if (h3) h3.textContent = 'Unable to load properties from server.';
        if (p) p.textContent = err.message || 'Please ensure the backend server and MySQL database are running.';
      }
    }
  }

  // Favorite toggle
  if (propertyGrid) {
    propertyGrid.addEventListener('click', async (e) => {
      const favBtn = e.target.closest('.card-fav-btn');
      if (!favBtn) return;
      if (!getToken()) {
        window.location.href = '/pages/login.html';
        return;
      }
      const id = favBtn.dataset.id;
      try {
        const res = await favoritesAPI.toggle(id);
        favBtn.classList.toggle('active', res.is_favorite);
        const icon = favBtn.querySelector('i');
        if (icon) {
          icon.className = `fa-${res.is_favorite ? 'solid' : 'regular'} fa-heart`;
        }
      } catch (err) {
        alert(err.message);
      }
    });
  }

  if (marketplaceSearchForm) {
    marketplaceSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loadProperties();
    });
  }

  [filterPrice, filterBhk, sortListings].forEach((el) => {
    if (el) el.addEventListener('change', loadProperties);
  });

  if (heroSearchForm) {
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loc = document.querySelector('#heroLocation')?.value || '';
      const budget = document.querySelector('#heroBudget')?.value || '';
      const bhk = document.querySelector('#heroBhk')?.value || '';
      if (marketSearchInput) marketSearchInput.value = loc;
      if (filterPrice) filterPrice.value = budget;
      if (filterBhk) filterBhk.value = bhk;
      loadProperties();
      document.querySelector('#Rent_House')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  loadProperties();
});
