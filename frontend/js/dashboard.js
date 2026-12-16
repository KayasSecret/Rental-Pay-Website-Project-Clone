// ==========================================================================
// RENTAL PAY — ROLE-BASED DASHBOARD (ADMIN / OWNER / TENANT)
// ==========================================================================

document.addEventListener('DOMContentLoaded', async () => {
  const {
    getToken,
    getUser,
    clearSession,
    propertiesAPI,
    enquiriesAPI,
    bookingsAPI,
    favoritesAPI,
    adminAPI,
  } = window.RentalPayAPI;

  if (!getToken() || !getUser()) {
    window.location.href = '/pages/login.html';
    return;
  }

  const user = getUser();
  const welcomeTitle = document.querySelector('#dashWelcome');
  const roleBadge = document.querySelector('#dashRole');
  const statsGrid = document.querySelector('#dashStats');
  const contentArea = document.querySelector('#dashContent');
  const logoutBtn = document.querySelector('#logoutBtn');

  if (welcomeTitle) welcomeTitle.textContent = `Welcome, ${user.full_name}`;
  if (roleBadge) roleBadge.textContent = user.role;

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = '/index.html';
    });
  }

  try {
    if (user.role === 'ADMIN') {
      const [{ stats }, { users }, { properties }] = await Promise.all([
        adminAPI.stats(),
        adminAPI.users(),
        adminAPI.properties(),
      ]);

      statsGrid.innerHTML = `
        <div class="stat-card"><span>Total Users</span><strong>${stats.totalUsers}</strong></div>
        <div class="stat-card"><span>Total Properties</span><strong>${stats.totalProperties}</strong></div>
        <div class="stat-card"><span>Available</span><strong>${stats.availableProperties}</strong></div>
        <div class="stat-card"><span>Pending</span><strong>${stats.pendingProperties}</strong></div>
        <div class="stat-card"><span>Enquiries</span><strong>${stats.totalEnquiries}</strong></div>
        <div class="stat-card"><span>Bookings</span><strong>${stats.totalBookings}</strong></div>
      `;

      contentArea.innerHTML = `
        <div class="dash-panel">
          <h3>Manage Users</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
              <tbody>
                ${users.map((u) => `
                  <tr>
                    <td>${u.full_name}</td>
                    <td>${u.email}</td>
                    <td><span class="pill">${u.role}</span></td>
                    <td>${new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
        <div class="dash-panel">
          <h3>Manage Properties</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Title</th><th>Owner</th><th>Rent</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${properties.map((p) => `
                  <tr>
                    <td><a href="/pages/property-details.html?id=${p.id}">${p.title}</a></td>
                    <td>${p.owner?.full_name || 'N/A'}</td>
                    <td>$${Number(p.monthly_rent)}/mo</td>
                    <td><span class="pill">${p.status}</span></td>
                    <td>
                      <button class="btn-sm" data-del-prop="${p.id}">Delete</button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (user.role === 'OWNER') {
      const [{ properties }, { enquiries }, { bookings }] = await Promise.all([
        propertiesAPI.list({ ownerOnly: 'true' }),
        enquiriesAPI.ownerList(),
        bookingsAPI.ownerList(),
      ]);

      statsGrid.innerHTML = `
        <div class="stat-card"><span>My Properties</span><strong>${properties.length}</strong></div>
        <div class="stat-card"><span>Received Enquiries</span><strong>${enquiries.length}</strong></div>
        <div class="stat-card"><span>Visit Requests</span><strong>${bookings.length}</strong></div>
      `;

      contentArea.innerHTML = `
        <div class="dash-panel">
          <div class="panel-head">
            <h3>My Properties</h3>
            <a href="/pages/add-property.html" class="btn-rp btn-primary-rp">+ Add Property</a>
          </div>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Title</th><th>Location</th><th>Rent</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${properties.length ? properties.map((p) => `
                  <tr>
                    <td><a href="/pages/property-details.html?id=${p.id}">${p.title}</a></td>
                    <td>${p.address}</td>
                    <td>$${Number(p.monthly_rent)}/mo</td>
                    <td><span class="pill">${p.status}</span></td>
                    <td><button class="btn-sm" data-del-prop="${p.id}">Delete</button></td>
                  </tr>`).join('') : '<tr><td colspan="5">No properties listed yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
        <div class="dash-panel">
          <h3>Tenant Enquiries</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Property</th><th>Visitor</th><th>Message</th><th>Status</th></tr></thead>
              <tbody>
                ${enquiries.length ? enquiries.map((e) => `
                  <tr>
                    <td>${e.property?.title || 'Property'}</td>
                    <td>${e.visitor_name || e.tenant?.full_name || 'Guest'} (${e.visitor_email || ''})</td>
                    <td>${e.message}</td>
                    <td><span class="pill">${e.status}</span></td>
                  </tr>`).join('') : '<tr><td colspan="4">No enquiries received yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
        <div class="dash-panel">
          <h3>Visit / Booking Requests</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Property</th><th>Tenant</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${bookings.length ? bookings.map((b) => `
                  <tr>
                    <td>${b.property?.title || 'Property'}</td>
                    <td>${b.tenant?.full_name || 'Tenant'}</td>
                    <td>${new Date(b.booking_date).toLocaleDateString()}</td>
                    <td><span class="pill">${b.status}</span></td>
                    <td>
                      <button class="btn-sm" data-book-id="${b.id}" data-book-status="APPROVED">Approve</button>
                      <button class="btn-sm" data-book-id="${b.id}" data-book-status="REJECTED">Reject</button>
                    </td>
                  </tr>`).join('') : '<tr><td colspan="5">No booking requests yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      const [{ favorites }, { enquiries }, { bookings }] = await Promise.all([
        favoritesAPI.list(),
        enquiriesAPI.mine(),
        bookingsAPI.mine(),
      ]);

      statsGrid.innerHTML = `
        <div class="stat-card"><span>Saved Favorites</span><strong>${favorites.length}</strong></div>
        <div class="stat-card"><span>My Enquiries</span><strong>${enquiries.length}</strong></div>
        <div class="stat-card"><span>Visit Requests</span><strong>${bookings.length}</strong></div>
      `;

      contentArea.innerHTML = `
        <div class="dash-panel">
          <h3>Saved Favorites</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Property</th><th>Location</th><th>Rent</th></tr></thead>
              <tbody>
                ${favorites.length ? favorites.map((f) => `
                  <tr>
                    <td><a href="/pages/property-details.html?id=${f.property.id}">${f.property.title}</a></td>
                    <td>${f.property.address}</td>
                    <td>$${Number(f.property.monthly_rent)}/mo</td>
                  </tr>`).join('') : '<tr><td colspan="3">No saved properties yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
        <div class="dash-panel">
          <h3>My Enquiries</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Property</th><th>Message</th><th>Status</th></tr></thead>
              <tbody>
                ${enquiries.length ? enquiries.map((e) => `
                  <tr>
                    <td>${e.property?.title || 'Property'}</td>
                    <td>${e.message}</td>
                    <td><span class="pill">${e.status}</span></td>
                  </tr>`).join('') : '<tr><td colspan="3">No enquiries sent yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
        <div class="dash-panel">
          <h3>My Visit Requests</h3>
          <div class="table-wrap">
            <table class="dash-table">
              <thead><tr><th>Property</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                ${bookings.length ? bookings.map((b) => `
                  <tr>
                    <td>${b.property?.title || 'Property'}</td>
                    <td>${new Date(b.booking_date).toLocaleDateString()}</td>
                    <td><span class="pill">${b.status}</span></td>
                  </tr>`).join('') : '<tr><td colspan="3">No visit requests yet.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    // Bind delete property & booking status actions
    contentArea.addEventListener('click', async (e) => {
      const delId = e.target.dataset?.delProp;
      if (delId) {
        await propertiesAPI.remove(delId);
        window.location.reload();
      }
      const bookId = e.target.dataset?.bookId;
      const bookStatus = e.target.dataset?.bookStatus;
      if (bookId && bookStatus) {
        await bookingsAPI.updateStatus(bookId, bookStatus);
        window.location.reload();
      }
    });
  } catch (err) {
    contentArea.innerHTML = `<div class="dash-panel"><p class="form-feedback error" style="display:block;">${err.message}</p></div>`;
  }
});
