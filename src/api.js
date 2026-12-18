// Thin wrapper around the JSON API. Components never call fetch directly.
const API_URL = '/api/items';

export async function fetchItems(signal) {
  const res = await fetch(API_URL, { signal });
  if (!res.ok) {
    throw new Error(`Failed to load items (HTTP ${res.status}).`);
  }
  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new Error('Failed to load items (unexpected response).');
  }
  return data;
}

export async function createItem(item) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  if (!res.ok) {
    throw new Error(`Could not add the item (HTTP ${res.status}).`);
  }
  return res.json();
}
