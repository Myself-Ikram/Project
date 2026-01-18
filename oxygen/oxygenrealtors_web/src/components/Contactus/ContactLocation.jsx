import React, { useEffect, useState } from "react";
import { hosturl } from "../../libs/Constant";

const LocationSection = () => {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${hosturl}/unregistered/contact/support`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contact info");
        return res.json();
      })
      .then((data) => {
        if (data && data.length > 0) {
          setContactInfo(data[0]);
        } else {
          setError("No contact info found");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto p-4 pb-20">
      <h2 className="text-2xl font-bold mb-4">Our Location</h2>

      {/* Map Embed Card */}
      <div className="card bg-base-100 shadow-xl mb-6">
        <div className="relative h-64 md:h-96 w-full">
          {/* Google Maps iframe embed for Hyderabad */}
          <iframe
            title="Hyderabad Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.228918287166!2d78.4677226143329!3d17.385044788110754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb973df0d5781d%3A0xc5d3b93341e3d7f9!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1690123456789!5m2!1sen!2sin"
            width="100%"
            height="100%"
            className="rounded-xl"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Contact Card */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <h3 className="card-title text-xl mb-3">Oxygen Realtors</h3>

          {loading && <p>Loading contact info...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {contactInfo && (
            <>
              <div className="flex items-center mb-2">
                {/* Location Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <p>{contactInfo.address || "Address not available"}</p>
              </div>

              <div className="flex items-center mb-2">
                {/* Phone Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <p>{contactInfo.phoneNumber || "Phone not available"}</p>
              </div>

              <div className="flex items-center">
                {/* Email Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <p>{contactInfo.email || "Email not available"}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationSection;
