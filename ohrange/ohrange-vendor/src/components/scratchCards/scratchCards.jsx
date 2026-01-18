import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';

export default function ScratchCards() {
  const [scratchCards, setScratchCards] = useState([]);
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [cashback, setCashback] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${hosturl}/api/scratchcards`)
      .then(response => {
        setScratchCards(response.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching scratch cards:', err);
        setError('Failed to load scratch cards.');
        setLoading(false);
      });
  }, []);

  const handleAddScratchCard = () => {
    if (!minAmount || !maxAmount || !cashback) return;

    const newCard = { minAmount, maxAmount, cashback };
    axios.post(`${hosturl}/api/scratchcards`, newCard)
      .then(response => {
        setScratchCards([...scratchCards, response.data]);
        setMinAmount('');
        setMaxAmount('');
        setCashback('');
      })
      .catch(err => console.error('Error adding scratch card:', err));
  };

  const handleDeleteScratchCard = (id) => {
    axios.delete(`${hosturl}/api/scratchcards/${id}`)
      .then(() => {
        setScratchCards(scratchCards.filter(card => card._id !== id));
      })
      .catch(err => console.error('Error deleting scratch card:', err));
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-primary">🎁 Scratch Cards Management</h1>

      {/* Form Card */}
      <div className="card bg-base-100 shadow-lg mb-8">
        <div className="card-body">
          <h2 className="card-title">Add New Scratch Card</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <input
              type="number"
              placeholder="Min Amount"
              className="input input-bordered w-full"
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
            />
            <input
              type="number"
              placeholder="Max Amount"
              className="input input-bordered w-full"
              value={maxAmount}
              onChange={(e) => setMaxAmount(e.target.value)}
            />
            <input
              type="number"
              placeholder="Cashback"
              className="input input-bordered w-full"
              value={cashback}
              onChange={(e) => setCashback(e.target.value)}
            />
          </div>
          <div className="card-actions justify-end mt-4">
            <button onClick={handleAddScratchCard} className="btn btn-primary">
              ➕ Add Card
            </button>
          </div>
        </div>
      </div>

      {/* Status Handling */}
      {loading ? (
        <div className="flex justify-center mt-10">
          <span className="loading loading-spinner text-primary loading-lg"></span>
        </div>
      ) : error ? (
        <div className="alert alert-error shadow-lg mb-4">
          <span>{error}</span>
        </div>
      ) : scratchCards.length === 0 ? (
        <div className="alert alert-info shadow-lg mb-4">
          <span>No Scratch Cards Available</span>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full shadow-md">
            <thead className="bg-base-200">
              <tr>
                <th>#</th>
                <th>Min Amount</th>
                <th>Max Amount</th>
                <th>Cashback</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scratchCards.map((card, index) => (
                <tr key={card._id}>
                  <th>{index + 1}</th>
                  <td>₹{card.minAmount}</td>
                  <td>₹{card.maxAmount}</td>
                  <td>₹{card.cashback}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-error text-white"
                      onClick={() => handleDeleteScratchCard(card._id)}
                    >
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
