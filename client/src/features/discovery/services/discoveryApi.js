export async function discoverBusinesses({ area = '', category = '', q = '', lat, lng } = {}) {
  const params = new URLSearchParams();
  if (area && area !== 'all') params.set('area', area);
  if (category && category !== 'all') params.set('category', category);
  if (q && q.trim()) params.set('q', q.trim());
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    params.set('lat', String(lat));
    params.set('lng', String(lng));
  }

  const token = localStorage.getItem('token');
  const query = params.toString();
  const res = await fetch(`/api/discovery${query ? `?${query}` : ''}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message || 'Nearby businesses could not be loaded.');
  }

  return payload.data || { results: [], areas: [], categories: [] };
}
