import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setName(e.target.value);
    if (validationError) setValidationError('');
    if (submitError) setSubmitError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();

    // Validation: the name must not be empty (or whitespace only).
    if (!trimmed) {
      setValidationError('Name is required');
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch {
      setSubmitError('The item could not be added. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="add-form">
      <h2>Add an item</h2>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={handleChange}
        aria-invalid={validationError ? 'true' : 'false'}
        aria-describedby={validationError ? 'item-name-error' : undefined}
      />
      {validationError && (
        <p id="item-name-error" role="alert" className="field-error">
          {validationError}
        </p>
      )}
      {submitError && (
        <p role="alert" className="field-error">
          {submitError}
        </p>
      )}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
    </form>
  );
}
