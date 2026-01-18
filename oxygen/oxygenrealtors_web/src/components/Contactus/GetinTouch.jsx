import React, { useState } from 'react';
import { hosturl } from '../../libs/Constant';

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
  });

  // Add statusType to distinguish success or error
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${hosturl}/unregistered/create/getintouch`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage('Thank you! Your details have been submitted.');
        setStatusType('success');
        setFormData({ name: '', email: '', phoneNumber: '' }); // reset form
      } else {
        const errorData = await response.json();
        setStatusMessage(`Error: ${errorData.message || 'Something went wrong.'}`);
        setStatusType('error');
      }
    } catch (error) {
      setStatusMessage(`Error: ${error.message}`);
      setStatusType('error');
    }
  };

  return (
    <div className="flex justify-center items-center py-10 px-4">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-center text-3xl font-bold mb-6">Get in Touch</h2>

          <form onSubmit={handleSubmit}>
            {/* First Name Field */}
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">
                  First Name<span className="text-error">*</span>
                </span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter here"
                className="input input-bordered w-full focus:outline-none focus:ring-0 focus:border-gray-300"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">
                  Email<span className="text-error">*</span>
                </span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your mail"
                className="input input-bordered w-full focus:outline-none focus:ring-0 focus:border-gray-300"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone Number Field */}
            <div className="form-control mb-6">
              <label className="label">
                <span className="label-text font-semibold">
                  Phone number<span className="text-error">*</span>
                </span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="(+91)"
                className="input input-bordered w-full focus:outline-none focus:ring-0 focus:border-gray-300"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="form-control mt-6 flex justify-center">
              <button type="submit" className="btn btn-primary w-full max-w-xs">
                Submit
              </button>
            </div>
          </form>

          {/* Status message */}
          {statusMessage && (
            <p
              className={`mt-4 text-center text-sm ${
                statusType === 'success' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
