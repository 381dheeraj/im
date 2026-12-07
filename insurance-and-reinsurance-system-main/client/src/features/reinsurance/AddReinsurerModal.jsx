import React, { useState } from 'react';

const AddReinsurerModal = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !contact || !email) {
      setError('All fields are required.');
      return;
    }
    setError('');
    onCreate({ name, contact, email });
    setName('');
    setContact('');
    setEmail('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-lg">
        <h2 className="text-2xl font-semibold mb-4">Add Reinsurer</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Reinsurer name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">
              <span className="label-text">Contact</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Contact number"
              value={contact}
              onChange={e => setContact(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              className="input input-bordered w-full"
              placeholder="name@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          {error && <div className="text-sm text-error">{error}</div>}
          <div className="modal-action">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReinsurerModal;
