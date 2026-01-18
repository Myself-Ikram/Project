import React from "react";

export default function WhyChooseUs() {
 const features = [
  {
    title: "Trusted Experts in Real Estate",
    desc: "We bring years of experience and in-depth market knowledge to help you make confident decisions.",
  },
  {
    title: "End-to-End Support",
    desc: "From the first consultation to closing the deal, we're with you every step of the way.",
  },
  {
    title: "Tailored Solutions for Every Buyer",
    desc: "We listen to your needs and craft personalized strategies to match your goals and budget.",
  },
  {
    title: "Transparent Deals",
    desc: "No hidden fees or surprises—just clear, honest communication throughout your journey.",
  },
  {
    title: "Fast and Responsive Service",
    desc: "Time matters. We respond quickly, act efficiently, and prioritize your timeline.",
  },
  {
    title: "Local Insights",
    desc: "We know the neighborhoods, trends, and hidden gems that help you make informed choices.",
  },
];


  return (
    <section className="py-12 px-4 max-w-7xl mx-auto text-center">
      {/* About us text */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">About us</h2>
      <p className="text-gray-700 max-w-4xl mx-auto mb-10">
        We turn real estate dreams into reality. Whether you’re buying,
        selling, or investing, our dedicated team of experts is here to guide
        you at every step. With deep market knowledge, personalized service, and
        a commitment to trust and transparency, we help you find not just a
        property — but a place to call home. From residential to commercial
        spaces, we simplify your journey with smart solutions and reliable
        support.
      </p>

      {/* Why choose us */}
      <h3 className="text-2xl font-semibold mb-8">Why Choose us</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#E6F0FF] hover:bg-[#dde9ff] text-black shadow-md rounded-lg p-6 transition duration-300 ease-in-out"
          >
            <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
            {feature.desc && (
              <p className="text-sm text-gray-600">{feature.desc}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
