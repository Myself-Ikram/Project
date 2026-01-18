import React from "react";

export default function OurServices() {
  const features = [
    {
      title: "Residential Sales",
      desc: "Helping you find your dream home with ease.",
    },
    {
      title: "Commercial Leasing",
      desc: "Expert guidance for your business location needs.",
    },
    {
      title: "Property Management",
      desc: "Comprehensive management services for your properties.",
    },
    {
      title: "Real Estate Consulting",
      desc: "Professional advice to maximize your investments.",
    },
    {
      title: "Market Analysis",
      desc: "Time matters. We respond quickly, act efficiently, and prioritize your timeline.",
    },
    {
      title: "Investment Properties",
      desc: "Find the best investment opportunities available.",
    },
  ];

  return (
    <section className="py-10 px-4 sm:px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
      <h3 className="text-2xl font-semibold text-center mb-8">Our Services</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="text-black shadow-md rounded-lg p-6 transition duration-300 ease-in-out w-full"
          >
            <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
            <p className="text-sm text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
