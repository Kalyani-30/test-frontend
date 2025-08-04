import React, { useState } from 'react';

import { submitGuests } from '../api/Guestapi';
import { Addguest } from '../Types/types';



interface Props {
  initialGuests: Addguest[];
  onClose: () => void;
  onSubmit: (guests: Addguest[]) => void;
}

const AddGuestsModal: React.FC<Props> = ({ initialGuests, onClose, onSubmit }) => {
const [guests, setGuests] = useState<Addguest[]>(
  initialGuests.length > 0
    ? initialGuests.map(g => ({
        name: g.name ?? '',
        contactNumber: g.contactNumber,
        email: g.email,
      }))
    : [{ name: '', contactNumber: '', email: '' }]
);
  const [errors, setErrors] = useState<string[]>([]);

  const handleChange = (index: number, field: keyof Addguest, value: string) => {
    const updated = [...guests];
    updated[index][field] = value;
    setGuests(updated);
  };

  const addGuest = () =>
    setGuests([...guests, { name: '', contactNumber: '', email: '' }]);

  const removeGuest = (index: number) =>
    setGuests(guests.filter((_, i) => i !== index));

  const validateAndSubmit = async () => {
  const validationErrors: string[] = [];
  guests.forEach((g, i) => {
    if (!g.name) {
      validationErrors.push(`Guest ${i + 1}: Name is required`);
    }
  });

  if (validationErrors.length > 0) {
    setErrors(validationErrors);
  } else {
    try {
      setErrors([]);
      await submitGuests(
        guests.map(g => ({
          ...g,
          name: g.name ?? ''
        }))
      );        
      onSubmit(guests);                  
    } catch (error) {
      console.error('Error submitting guests:', error);
      setErrors(['Failed to submit guests to server.']);
    }
  }
};



  return (
    <div className="modal">
      <h2>Add Guests</h2>
      {errors.length > 0 && (
        <div className="errors">
          {errors.map((err, idx) => (
            <p key={idx} style={{ color: 'red' }}>{err}</p>
          ))}
        </div>
      )}
      {guests.map((guest, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Name"
            value={guest.name}
            onChange={(e) => handleChange(index, 'name', e.target.value)}
          />
          <input
            type="text"
            placeholder="Contact Number"
            value={guest.contactNumber}
            onChange={(e) => handleChange(index, 'contactNumber', e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={guest.email}
            onChange={(e) => handleChange(index, 'email', e.target.value)}
          />
          <button onClick={() => removeGuest(index)}>Remove</button>
        </div>
      ))}
      <button onClick={addGuest}>Add Another Guest</button>
      <button onClick={validateAndSubmit}>Submit</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default AddGuestsModal;