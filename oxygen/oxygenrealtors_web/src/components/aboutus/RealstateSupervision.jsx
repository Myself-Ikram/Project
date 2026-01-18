import React from 'react';

import supervisionImage from '../../assets/aboutus/supervisionimage.png'; 

export default function RealEstateSupervision() {
  return (
    <section className="px-4 md:px-10 py-10 bg-white">
      <h2 className="text-3xl md:text-3xl font-bold text-black text-center mb-12">
        Real Estate Supervision
      </h2>

      <div className="flex flex-col md:flex-row gap:4 md:gap-4">
        <div className=" md:w-1/2 flex justify-center">
          <img
            src={supervisionImage}
            alt="Real Estate Supervision Contract"
            className="w-full max-w-md rounded-xl shadow-lg" 
          />
        </div>

        <div className="md:w-1/2 text-left"> 
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Our Real Estate Supervision service ensures that your property is managed, monitored, and maintained with
            the highest level of care. From overseeing daily operations to coordinating maintenance, tenant
            communication, and compliance checks, we act as your reliable on-ground presence.
          </p>
          <button className="bg-orange-200 text-orange-800 font-semibold py-3 px-8 rounded-full shadow-md hover:bg-orange-300 transition-colors duration-300">
            Explore Services
          </button>
        </div>
      </div>
    </section>
  );
}