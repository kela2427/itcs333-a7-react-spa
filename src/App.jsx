// ITCS333 A7 — root component: owns the data (fetching, loading, error) and
// decides which view to show. The UI itself lives in src/components/.
import React, { useEffect, useState } from 'react';
import { fetchItems, createItem } from './api.js';
import Loading from './components/Loading.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'success'
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Load the list on mount (and again whenever the user presses Retry).
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    fetchItems(controller.signal)
      .then((data) => {
        setItems(data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setErrorMessage(err.message);
        setStatus('error');
      });
    return () => controller.abort();
  }, [reloadKey]);

  // POST the new item, then refresh the list from the API. If the refreshed
  // list does not contain the new item yet, keep the server's response so the
  // user always sees what they just added.
  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    try {
      const fresh = await fetchItems();
      setItems(fresh.some((i) => i.id === created.id) ? fresh : [...fresh, created]);
    } catch {
      setItems((prev) => [...prev, created]);
    }
  }

  const selected = items.find((item) => item.id === selectedId);

  return (
    <main className="app">
      <h1>Items</h1>

      {selected ? (
        <ItemDetail item={selected} onBack={() => setSelectedId(null)} />
      ) : (
        <>
          {status === 'loading' && <Loading />}
          {status === 'error' && (
            <ErrorMessage message={errorMessage} onRetry={() => setReloadKey((k) => k + 1)} />
          )}
          {status === 'success' && (
            <>
              <ItemList items={items} onSelect={setSelectedId} />
              <AddItemForm onAdd={handleAdd} />
            </>
          )}
        </>
      )}
    </main>
  );
}
