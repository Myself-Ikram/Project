import React from "react";
import brokerage from '../../assets/images/brokerageimage.png';
import { useNavigate } from 'react-router-dom';

export default function RealEstateInfo() {
  const navigate = useNavigate();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="px-4 md:px-20 py-10">
      <div className="text-center mb-10">
        <p className="text-sm text-gray-500">Best Project of the Years</p>
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Our Expertise, Seamless Real Estate Transfers
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-full md:w-1/2 md:ml-20 mt-5">
          <h3 className="text-2xl font-semibold mb-3 text-black">
            The transfer of real estate
          </h3>

          <p className="text-gray-600 mb-6 max-w-md">
           The transfer of real estate involves the legal conveyance of property ownership from one party to another. At our firm, we guide you through every step of this process —
            from title verification and due diligence to registration and final documentation. Whether you're buying a residential plot to build your dream home or investing in commercial land, we ensure:
            Clear title ownership
            Compliance with local property laws
            Secure and smooth transactions
            With our experience and client-first approach, we help you make real estate decisions with confidence and peace of mind.          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button
            className="btn bg-black text-white rounded-full px-6 py-3 w-full sm:w-auto"
            onClick={() => {
              scrollToTop();
              navigate('/services');
            }}
          >
            Services
          </button>

          <button
            className="btn bg-white border border-gray-300 text-black rounded-full px-6 py-3 w-full sm:w-auto"
            onClick={() => {
              scrollToTop();
              navigate('/projects');
            }}
          >
            Projects
          </button>

          </div>

          {/* Stats always in a row */}
          <div className="flex flex-row gap-10 flex-wrap justify-start">
            <div className="text-left">
              <h4 className="text-2xl font-bold text-black">1200+</h4>
              <p className="text-sm text-gray-500">Plots</p>
            </div>
            <div className="text-left">
              <h4 className="text-2xl font-bold text-black">4+</h4>
              <p className="text-sm text-gray-500">Projects</p>
            </div>
            <div className="text-left">
              <h4 className="text-2xl font-bold text-black">850+</h4>
              <p className="text-sm text-gray-500">Happy Customers</p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center mt-5 md:mt-0">
          <img
            src={brokerage}
            alt="Broker discussion"
            className="w-full max-w-sm rounded-xl shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
