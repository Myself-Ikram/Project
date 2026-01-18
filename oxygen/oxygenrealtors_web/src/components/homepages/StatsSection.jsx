import React from "react";

export default function StatsSection() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-blue-500 to-green-400 text-white py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold">Trusted by Thousands</h2>
        <p className="text-sm md:text-base mt-2">Join the growing community of smart investors</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h3 className="text-xl md:text-2xl font-bold">2.5k+</h3>
          <p className="text-sm mt-1">Assets Under Management</p>
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold">50K+</h3>
          <p className="text-sm mt-1">Active Users</p>
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold">99.9%</h3>
          <p className="text-sm mt-1">Uptime</p>
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-bold">24/7</h3>
          <p className="text-sm mt-1">Customer Support</p>
        </div>
      </div>
    </section>
  );
}
