// Swap for the team's shared API client/base URL/auth if one exists.
async function req(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api/group-buys${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const listGroupBuys = (params = {}) => req('?' + new URLSearchParams(params));
export const getGroupBuy = (id) => req(`/${id}`);
export const createGroupBuy = (payload) => req('', { method: 'POST', body: JSON.stringify(payload) });
export const joinGroupBuy = (id) => req(`/${id}/join`, { method: 'POST' });
