import React from 'react';

export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items yet. Add the first one below.</p>;
  }
  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" className="item-link" onClick={() => onSelect(item.id)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
