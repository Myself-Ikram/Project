import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { hosturl } from '../constants/constant';

export default function Settings() {
  const token = localStorage.getItem('token'); // or wherever your token is stored
  const [formData, setFormData] = useState({
    minDeposit: '',
    maxDeposit: '',
    minWithdraw: '',
    maxWithdraw: '',
    withdrawalCommission: '',
    gameCommission: '',
    contactUsLink: '',
    termsAndConditionsLink: '',
    telegramLink: '',
    privacyPolicyLink: '',
    referralPercentage: '',
    appLink: '',
    mobileNumber: '',
    whatsappNumber: '',
    email: ''
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

 useEffect(() => {
  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${hosturl}/api/settings`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setFormData(response.data.data || {});
      setLoading(false);
    } catch (err) {
      console.error('Error fetching settings:', err);
      setLoading(false);
      setError('Failed to load settings.');
    }
  };

  fetchSettings();
}, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const token = localStorage.getItem('token'); // or however you store the token
    await axios.post(`${hosturl}/api/settings`, formData, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    alert('Settings saved successfully!');
  } catch (err) {
    console.error('Error saving settings:', err);
    setError('Failed to save settings.');
  }
};


  const handleClick = () => {
    navigate('/scratchcards');
  };

  if (loading) return <div className="p-6 text-xl font-semibold">Loading...</div>;
  if (error) return <div className="p-6 text-red-600 text-xl font-semibold">{error}</div>;

  const inputField = (label, name, type = 'text', required = true) => (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text">{label}</span>
      </label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        className="input input-bordered w-full"
        required={required}
      />
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <button onClick={handleClick} className="btn btn-primary">ScratchCards</button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow">
        {inputField('Min Deposit', 'minDeposit', 'number')}
        {inputField('Max Deposit', 'maxDeposit', 'number')}
        {inputField('Min Withdraw', 'minWithdraw', 'number')}
        {inputField('Max Withdraw', 'maxWithdraw', 'number')}
        {inputField('Withdrawal Commission (%)', 'withdrawalCommission', 'number')}
        {inputField('Game Commission (%)', 'gameCommission', 'number')}
        {inputField('Referral Percentage (%)', 'referralPercentage', 'number')}
        {inputField('App Link', 'appLink',)}
        {inputField('Contact Us Link', 'contactUsLink', 'url')}
        {inputField('Terms & Conditions Link', 'termsAndConditionsLink', 'url')}
        {inputField('Telegram Link', 'telegramLink', 'url')}
        {inputField('Privacy Policy Link', 'privacyPolicyLink', 'url')}
        {inputField('Mobile Number', 'mobileNumber', 'tel')}
        {inputField('WhatsApp Number', 'whatsappNumber', 'tel')}
        {inputField('Email', 'email', 'email')}

        <div className="md:col-span-2">
          <button type="submit" className="btn btn-success w-full">Save Settings</button>
        </div>
      </form>
    </div>
  );
}
