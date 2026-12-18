import React from 'react';

export default function ItemDetail({ item, onBack }) {
  const hasPrice = item.price !== undefined && item.price !== null && item.price !== '';
  const price = Number(item.price);

  return (
    <article className="item-detail">
      <button type="button" className="back" onClick={onBack}>
        Back to list
      </button>
      <h2>{item.name}</h2>
      {hasPrice && !Number.isNaN(price) ? (
        <p>{`Price: $${price.toFixed(2)}`}</p>
      ) : (
        <p>No price listed.</p>
      )}
      {item.description && <p>{item.description}</p>}
    </article>
  );
}
