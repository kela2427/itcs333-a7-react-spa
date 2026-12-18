// Dev-only fake API so `npm run dev` works without a backend.
// Installed from main.jsx when import.meta.env.DEV is true. Tests never load it.
export function installDevApi() {
  const realFetch = window.fetch.bind(window);
  const items = [
    { id: 1, name: 'Notebook', price: 3.5, description: 'A5, 80 pages, ruled.' },
    { id: 2, name: 'Pen', price: 1.25, description: 'Blue ink, 0.7 mm.' }
  ];
  let nextId = 3;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  window.fetch = async (input, init = {}) => {
    const url = input instanceof Request ? input.url : String(input);
    const { pathname } = new URL(url, window.location.href);
    if (pathname !== '/api/items') return realFetch(input, init);

    const method = (init.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    await wait(400); // long enough to see the loading state

    if (method === 'POST') {
      const body = JSON.parse(init.body);
      const created = { id: nextId++, ...body };
      items.push(created);
      return new Response(JSON.stringify(created), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    return new Response(JSON.stringify(items), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
}
