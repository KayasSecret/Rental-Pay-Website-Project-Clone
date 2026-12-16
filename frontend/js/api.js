// ==========================================================================
// RENTAL PAY — CENTRALIZED FETCH API CLIENT
// ==========================================================================

const API_BASE = window.location.origin.includes('localhost:5000')
  ? '/api'
  : 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('rp_token');
}

function setToken(token) {
  if (token) localStorage.setItem('rp_token', token);
  else localStorage.removeItem('rp_token');
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('rp_user') || 'null');
  } catch {
    return null;
  }
}

function setUser(user) {
  if (user) localStorage.setItem('rp_user', JSON.stringify(user));
  else localStorage.removeItem('rp_user');
}

function clearSession() {
  localStorage.removeItem('rp_token');
  localStorage.removeItem('rp_user');
}

async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

const authAPI = {
  register: (payload) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => apiFetch('/auth/me'),
  logout: () => apiFetch('/auth/logout', { method: 'POST' }),
};

const propertiesAPI = {
  list: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, v);
    });
    const query = qs.toString();
    return apiFetch(`/properties${query ? `?${query}` : ''}`);
  },
  getById: (id) => apiFetch(`/properties/${id}`),
  create: (formData) => apiFetch('/properties', { method: 'POST', body: formData }),
  update: (id, payload) => apiFetch(`/properties/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => apiFetch(`/properties/${id}`, { method: 'DELETE' }),
};

const enquiriesAPI = {
  create: (payload) => apiFetch('/enquiries', { method: 'POST', body: JSON.stringify(payload) }),
  mine: () => apiFetch('/enquiries/mine'),
  ownerList: () => apiFetch('/enquiries/owner'),
  updateStatus: (id, status) => apiFetch(`/enquiries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

const bookingsAPI = {
  create: (payload) => apiFetch('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  mine: () => apiFetch('/bookings/mine'),
  ownerList: () => apiFetch('/bookings/owner'),
  updateStatus: (id, status) => apiFetch(`/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

const favoritesAPI = {
  list: () => apiFetch('/favorites'),
  toggle: (propertyId) => apiFetch(`/favorites/${propertyId}`, { method: 'POST' }),
};

const donationsAPI = {
  create: (payload) => apiFetch('/donations', { method: 'POST', body: JSON.stringify(payload) }),
  list: () => apiFetch('/donations'),
};

const adminAPI = {
  stats: () => apiFetch('/admin/stats'),
  users: () => apiFetch('/admin/users'),
  updateUserRole: (id, role) => apiFetch(`/admin/users/${id}/role`, { method: 'PATCH', body: JSON.stringify({ role }) }),
  properties: () => apiFetch('/admin/properties'),
  updatePropertyStatus: (id, status) => apiFetch(`/admin/properties/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

window.RentalPayAPI = {
  getToken,
  setToken,
  getUser,
  setUser,
  clearSession,
  authAPI,
  propertiesAPI,
  enquiriesAPI,
  bookingsAPI,
  favoritesAPI,
  donationsAPI,
  adminAPI,
};
