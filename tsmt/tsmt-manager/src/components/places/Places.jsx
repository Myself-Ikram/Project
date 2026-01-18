import React, { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const StateCityManager = () => {
  const [states, setStates] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [stateInput, setStateInput] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const [editingStateIndex, setEditingStateIndex] = useState(null);
  const [editingCityIndex, setEditingCityIndex] = useState(null);

  const handleAddOrUpdateState = () => {
    if (!stateInput.trim()) return;

    if (editingStateIndex !== null) {
      const updatedStates = [...states];
      updatedStates[editingStateIndex].name = stateInput;
      setStates(updatedStates);
      setEditingStateIndex(null);
    } else {
      if (states.some((s) => s.name.toLowerCase() === stateInput.toLowerCase())) return;
      setStates([...states, { name: stateInput, cities: [] }]);
    }

    setStateInput("");
  };

  const handleEditState = (index) => {
    setStateInput(states[index].name);
    setEditingStateIndex(index);
    setShowForm(true);
  };

  const handleDeleteState = (index) => {
    const updated = [...states];
    updated.splice(index, 1);
    setStates(updated);
  };

  const handleAddOrUpdateCity = () => {
    if (!selectedState || !cityInput.trim()) return;

    const updatedStates = [...states];
    const stateIndex = updatedStates.findIndex((s) => s.name === selectedState);

    if (editingCityIndex !== null) {
      updatedStates[stateIndex].cities[editingCityIndex] = cityInput;
      setEditingCityIndex(null);
    } else {
      updatedStates[stateIndex].cities.push(cityInput);
    }

    setStates(updatedStates);
    setCityInput("");
  };

  const handleEditCity = (stateIndex, cityIndex) => {
    setSelectedState(states[stateIndex].name);
    setCityInput(states[stateIndex].cities[cityIndex]);
    setEditingCityIndex(cityIndex);
    setShowForm(true);
  };

  const handleDeleteCity = (stateIndex, cityIndex) => {
    const updatedStates = [...states];
    updatedStates[stateIndex].cities.splice(cityIndex, 1);
    setStates(updatedStates);
  };

  return (
    <div className="max-w-5xl p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold mb-4">Manage States and Cities</h2>
        <button className="btn btn-accent" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close" : "Add Place"}
        </button>
      </div>

      {showForm && (
        <div className="card bg-white shadow-md p-4 rounded-lg space-y-4">
          {/* Add or Edit State */}
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="label">
                <span className="label-text">State Name:</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                value={stateInput}
                onChange={(e) => setStateInput(e.target.value)}
                placeholder="Enter state"
              />
            </div>
            <button className="btn btn-primary" onClick={handleAddOrUpdateState}>
              {editingStateIndex !== null ? "Update State" : "Add State"}
            </button>
          </div>

          {/* Add or Edit City */}
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="label">
                <span className="label-text">Select State:</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                <option value="">-- Select State --</option>
                {states.map((state, index) => (
                  <option key={index} value={state.name}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="label">
                <span className="label-text">City Name:</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Enter city"
              />
            </div>
            <button className="btn btn-primary" onClick={handleAddOrUpdateCity}>
              {editingCityIndex !== null ? "Update City" : "Add City"}
            </button>
          </div>
        </div>
      )}

      {/* State & City List */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table w-full table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th>State</th>
              <th>Cities</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {states.map((state, sIndex) => (
              <tr key={sIndex}>
                <td className="font-medium">{state.name}</td>
                <td>
                  <ul className="space-y-1">
                    {state.cities.map((city, cIndex) => (
                      <li key={cIndex} className="flex items-center justify-between">
                        <span>{city}</span>
                        <span className="flex gap-2">
                          <button
                            onClick={() => handleEditCity(sIndex, cIndex)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Edit City"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            onClick={() => handleDeleteCity(sIndex, cIndex)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete City"
                          >
                            <FiTrash2 />
                          </button>
                        </span>
                      </li>
                    ))}
                    {state.cities.length === 0 && (
                      <li className="text-gray-400 italic">No cities</li>
                    )}
                  </ul>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditState(sIndex)}
                      className="btn btn-sm btn-outline btn-info"
                    >
                      <FiEdit2 className="mr-1" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteState(sIndex)}
                      className="btn btn-sm btn-outline btn-error"
                    >
                      <FiTrash2 className="mr-1" /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {states.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center text-gray-400 italic">
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StateCityManager;
