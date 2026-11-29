// Swap for the team's shared API client/base URL/auth if one exists.
export async function generateMarketingCopy(payload) {
  const token = localStorage.getItem('token');
  const res = await fetch('/api/ai/marketing-copy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Generation failed');
  return data;
}
