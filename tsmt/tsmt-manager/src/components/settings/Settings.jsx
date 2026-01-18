import React, { useState } from "react";

const ContactDetailsForm = () => {
  const [formData, setFormData] = useState({
    address: "",
    email: "",
    mobile: "",
    whatsapp: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    // Submit logic here
  };

  return (
    <div className="p-6 max-w-2xl">
      <h2 className="text-lg font-semibold mb-4">Contact Details</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg shadow-black/30 space-y-4"
      >
        {/* Address */}
        <div>
          <label className="label">
            <span className="label-text">Address:</span>
          </label>
          <textarea
            name="address"
            className="textarea textarea-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
            rows={3}
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter full address"
            required
          />
        </div>

        {/* Email & Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">
              <span className="label-text">Email id:</span>
            </label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>
          <div>
            <label className="label">
              <span className="label-text">Mobile:</span>
            </label>
            <input
              type="tel"
              name="mobile"
              className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="10-digit mobile"
              required
            />
          </div>
        </div>

        {/* Whatsapp */}
        <div>
          <label className="label">
            <span className="label-text">Whatsapp number:</span>
          </label>
          <input
            type="tel"
            name="whatsapp"
            className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
            value={formData.whatsapp}
            onChange={handleChange}
            placeholder="Whatsapp number"
          />
        </div>

        {/* Submit Button */}
        <div className="text-center pt-4">
          <button type="submit" className="btn btn-primary px-8">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactDetailsForm;
