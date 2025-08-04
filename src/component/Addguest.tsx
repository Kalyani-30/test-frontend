import React, { useState, useEffect } from 'react';
import './Addguest.css';

import { fetchGuests } from '../api/Guestapi';
import AddGuestsModal from './AddGuestsModel';
import { Addguest } from '../Types/types';


const MainScreen: React.FC = () => {
  const [guests, setGuests] = useState<Addguest[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  useEffect(() => {
    const loadGuests = async () => {
      try {
        const data = await fetchGuests();
        setGuests(data);
      } catch (error) {
        console.error('Error loading guests:', error);
      }
    };

    loadGuests();
  }, []);

  const handleModalSubmit = (newGuests: Addguest[]) => {
    setGuests(newGuests);
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      <h1>Guest List</h1>

      <button className="add-button" onClick={() => setIsModalOpen(true)}>
        Add Guests
      </button>

      <div className="guest-list">
        {guests.length === 0 ? (
          <p>No guests added yet.</p>
        ) : (
          guests.map((guest, index) => (
            <div className="guest-card" key={index}>
              <strong>Name:</strong> {guest.name || 'N/A'} <br />
              <strong>Contact:</strong> {guest.contactNumber || 'N/A'} <br />
              <strong>Email:</strong> {guest.email || 'N/A'}
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <AddGuestsModal
          initialGuests={guests || []}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleModalSubmit}
        />
      )}
    </div>
  );
};

export default MainScreen;