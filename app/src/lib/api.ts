const API_BASE = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('admin_token');
}

async function fetchApi(path: string, options: RequestInit = {}) {
  const url = `${API_BASE}/api${path}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    localStorage.removeItem('admin_token');
    window.location.href = '/#/admin/login';
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  login: (username: string, password: string) =>
    fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),

  getMe: () => fetchApi('/auth/me'),

  getEvents: () => fetchApi('/events'),
  getActiveEvent: () => fetchApi('/events/active'),
  getEvent: (id: number) => fetchApi(`/events/${id}`),
  createEvent: (data: FormData) =>
    fetchApi('/events', { method: 'POST', body: data as any, headers: {} }),
  updateEvent: (id: number, data: FormData) =>
    fetchApi(`/events/${id}`, { method: 'PUT', body: data as any, headers: {} }),
  deleteEvent: (id: number) => fetchApi(`/events/${id}`, { method: 'DELETE' }),

  getGalleryAlbums: () => fetchApi('/gallery-albums'),
  getAllGalleryAlbums: () => fetchApi('/gallery-albums/all'),
  createGalleryAlbum: (data: FormData) =>
    fetchApi('/gallery-albums', { method: 'POST', body: data as any, headers: {} }),
  updateGalleryAlbum: (id: number, data: FormData) =>
    fetchApi(`/gallery-albums/${id}`, { method: 'PUT', body: data as any, headers: {} }),
  deleteGalleryAlbum: (id: number) => fetchApi(`/gallery-albums/${id}`, { method: 'DELETE' }),
  reorderGalleryAlbums: (orders: { id: number; sort_order: number }[]) =>
    fetchApi('/gallery-albums/reorder', { method: 'PUT', body: JSON.stringify({ orders }) }),

  getReviews: (eventId?: number) =>
    fetchApi(eventId ? `/reviews?event_id=${eventId}` : '/reviews'),
  createReview: (data: { event_id?: number; name: string; rating: number; comment: string }) =>
    fetchApi('/reviews', { method: 'POST', body: JSON.stringify(data) }),
  getAllReviews: () => fetchApi('/reviews/all'),
  approveReview: (id: number, isApproved: boolean) =>
    fetchApi(`/reviews/${id}/approve`, { method: 'PUT', body: JSON.stringify({ is_approved: isApproved }) }),
  deleteReview: (id: number) => fetchApi(`/reviews/${id}`, { method: 'DELETE' }),

  getSiteContent: () => fetchApi('/site-content/public'),
  updateSiteContent: (key: string, value: string, section?: string) =>
    fetchApi('/site-content', { method: 'PUT', body: JSON.stringify({ key, value, section }) }),
  updateSiteContentBatch: (items: { key: string; value: string; section?: string }[]) =>
    fetchApi('/site-content/batch', { method: 'PUT', body: JSON.stringify(items) }),

  getUsers: () => fetchApi('/users'),
  createUser: (data: any) => fetchApi('/users', { method: 'POST', body: JSON.stringify(data) }),
  deleteUser: (id: number) => fetchApi(`/users/${id}`, { method: 'DELETE' }),
};
