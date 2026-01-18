import React, { useEffect, useState } from "react";
import { hosturl } from "../constants/constant";

const ContactDetailsForm = () => {
  const [formData, setFormData] = useState({
    address: "",
    email: "",
    mobile: "",
    whatsapp: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch existing details on mount
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`${hosturl}/client/support/details`,{
          method: "GET",
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",          
          },
        });
        const data = await res.json();

        if (data?.data) {
          setFormData({
            address: data.data.address || "",
            email: data.data.email || "",
            mobile: data.data.callusOn?.toString() || "",
            whatsapp: data.data.whatsappNumber?.toString() || "",
          });
        }
      } catch (err) {
        console.error("Error fetching contact details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const res = await fetch(`${hosturl}/client/support/details`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          email: formData.email,
          callusOn: Number(formData.mobile),
          address: formData.address,
          whatsappNumber: Number(formData.whatsapp),
        }),
      });

      const result = await res.json();
      if (res.ok) {
        setMessage("Details updated successfully!");
      } else {
        setMessage(result.message || "Failed to update.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setMessage("Error submitting form.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl">
      <h2 className="text-lg font-semibold mb-4">Contact Details</h2>

      {message && <p className="mb-4 text-green-600">{message}</p>}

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
          <button
            type="submit"
            className="btn btn-primary px-8"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactDetailsForm;
