export const API_BASE = 'http://localhost/shop-api';
export async function api(path, { method='GET', body, auth=false, isForm=false } = {}) {
  const headers = {};
  if (!isForm && body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = localStorage.getItem('shop_token');
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${API_BASE}/${path}`, {
    method, headers, body: body === undefined ? undefined : (isForm ? body : JSON.stringify(body))
  });
  let data;
  try { data = await response.json(); } catch { throw new Error('Invalid server response. Check that Apache and PHP are running.'); }
  if (!response.ok || data.success === false) throw new Error(data.message || 'Request failed');
  return data;
}
export const money = value => `₹${Number(value || 0).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2})}`;
export const imageUrl = image => !image ? 'https://placehold.co/600x450?text=Product' : (/^https?:\/\//i.test(image) ? image : `${API_BASE}/uploads/${image}`);
