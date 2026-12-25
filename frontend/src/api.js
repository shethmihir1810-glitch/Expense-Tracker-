export const CATEGORIES = {
  income: ['Salary', 'Freelancing', 'Business', 'Other'],
  expense: ['Food', 'Shopping', 'Travel', 'Bills', 'Education', 'Entertainment', 'Healthcare', 'Other'],
};

export const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);

export async function api(path = '', method = 'GET', body) {
  const res = await fetch(`/api/transactions${path}`, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.message || 'Cannot reach the server. Is the backend running?');
  return data;
}
