import React, { useEffect, useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa6";
import { hosturl } from "../../libs/Constant";
import { Link } from "react-router-dom";  // <-- Import Link for navigation

export default function Footer() {
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => {
    // Fetch contact/support details
    fetch(`${hosturl}/unregistered/contact/support`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contact info");
        return res.json();
      })
      .then((data) => {
        if (data && data.length > 0) setContactInfo(data[0]);
        else setError("No contact info found");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <footer className="bg-white text-black mt-10">
      {/* Top CTA Section */}
      <div className="bg-gradient-to-r from-[#002F6C] to-[#0066CC] text-white px-4 md:px-20 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">Stay Connected</h2>
          <p className="text-sm text-gray-200">Never Miss an Update</p>
        </div>
        <div className="w-full md:w-[400px] flex bg-white rounded-full overflow-hidden max-w-full">
          <input
            type="email"
            placeholder="Enter your Mail here"
            className="flex-1 px-5 py-2 text-sm outline-none text-black"
          />
          <button className="bg-blue-600 text-white px-6 py-2 text-sm font-medium">
            Done
          </button>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="px-4 md:px-20 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* Company Info */}
        <div className="w-full">
          <h3 className="font-bold mb-2">Oxygen Realtors</h3>
          <p className="text-gray-600">
            We help you find the perfect property with trust, transparency, and ease.
          </p>
        </div>

        {/* Features */}
         <div className="w-full md:ml-15">
          <h3 className="font-bold mb-2">Feature</h3>
          <ul className="space-y-1 text-gray-600">
            {[
              { label: "About Us", path: "/aboutus" },
              { label: "Projects", path: "/projects" },
              { label: "Services", path: "/services" },
              { label: "Contact us", path: "/contact" },
            ].map(({ label, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  onClick={scrollToTop}
                  className="hover:text-blue-600 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="w-full">
          <h3 className="font-bold mb-2">Get In Touch</h3>

          {loading && <p className="text-gray-500">Loading contact info...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {contactInfo && (
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1"size={25} />
                <span>{contactInfo.address || "N/A"}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope />
                <span>{contactInfo.email || "N/A"}</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhoneAlt />
                <span>{contactInfo.phoneNumber || "N/A"}</span>
              </li>
            </ul>
          )}
        </div>

        {/* Social Links */}
        <div className="w-full md:ml-20">
          <h3 className="font-bold mb-2">Useful Links</h3>

          {loading && <p className="text-gray-500">Loading social links...</p>}
          {error && <p className="text-red-600">{error}</p>}

          {contactInfo && (
            <div className="flex gap-4 text-lg text-gray-700">
              <a href={contactInfo.twitter || "#"} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter className="hover:text-blue-500 cursor-pointer" />
              </a>
              <a href={contactInfo.instagram || "#"} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              </a>
              <a href={contactInfo.linkedin || "#"} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaFacebookF className="hover:text-blue-700 cursor-pointer" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Copyright */}
    <div className="text-center text-xs text-gray-500 py-4 border-t">
  RealEstate © 2025. All Rights Reserved by{" "}
  <a
    href="https://www.aptapace.com"  // replace with the correct URL
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-500 hover:underline"
  >
    Aptapace
  </a>
</div>

    </footer>
  );
}
