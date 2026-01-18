import React from "react";
import aboutusbg2 from '../../assets/images/aboutusbg2.jpg'; 
const WeAre = () => {
  return (
    <div className="py-10 ">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-3xl font-bold  mb-4">
            Growing With Our Communities
          </h1>
          <p className="text-sm  max-w-sm mx-auto">
            Transforming dreams into reality through transparent land deals and
            exceptional service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="stats shadow  mb-8">
              <div className="stat ">
                <div className="stat-title text-black ">Plots Sold</div>
                <div className="stat-value text-primary">1,200+</div>
                <div className="stat-desc text-black">Across South India</div>
              </div>
              <div className="stat">
                <div className="stat-title text-black">Happy Clients</div>
                <div className="stat-value text-secondary">850+</div>
                <div className="stat-desc text-black">Trusted Us</div>
              </div>
            </div>

            <div className="card  shadow-lg">
           <div className="card-body">
            <h2 className="card-title text-2xl mb-1">Our Story</h2>
            <p className="mb-2">
                Oxygen Realtors was founded with a transformative vision:
                to revolutionize land acquisition by making it simple, transparent,
                and rewarding. From our beginnings as a boutique land consultancy,
                we've grown into a premier real estate partner for discerning buyers
                and investors across prime locations.
            </p>
            <p>
                With a proven track record spanning over a decade, we've facilitated
                strategic land acquisitions for clients seeking both personal development
                opportunities and long-term investments. Our end-to-end approach ensures
                every transaction is backed by thorough due diligence and legal clarity.
            </p>
            </div>
            </div>
          </div>

      <div className="card image-full h-96 shadow-lg">
  <figure>
    <img
      src={aboutusbg2}
      alt="Aerial view of plotted land development"
      className="object-cover w-full h-full"
    />
  </figure>
  <div className="card-body justify-end">
    <h2 className="card-title text-3xl text-white">
      Strategically Planned Plots
    </h2>
    <p className="text-white">
      Our carefully surveyed land parcels offer optimal dimensions, road access,
      and future development potential.
    </p>
  </div>
</div>
        </div>

        {/* Our Mission Section */}
        <div className="card bg-primary text-primary-content shadow-xl mb-16">
          <div className="card-body">
            <h2 className="card-title text-3xl mb-6">Our Mission</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Democratizing Land Ownership
                </h3>
                <p>
                  To make plot purchases simple, transparent and accessible to
                  everyone - from first-time buyers to seasoned investors. We
                  break down complex processes into easy steps with complete
                  documentation.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Future-Ready Developments
                </h3>
                <p>
                  We carefully select locations with strong growth potential,
                  ensuring our clients' investments appreciate over time. Each
                  project undergoes rigorous due diligence for legal clarity and
                  development potential.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
    <div className="mb-16">
  <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
  <div className="grid md:grid-cols-3 gap-8">
    {values.map((value, index) => (
      <div
        key={index}
        className="card shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-105"
      >
        <div className="card-body p-6">
          <div className="text-4xl mb-2 text-primary">{value.icon}</div>
          <h3 className="card-title text-xl font-semibold mb-0">{value.title}</h3>
          <p>{value.description}</p>
        </div>
      </div>
    ))}
  </div>
</div>


      </div>
    </div>
  );
};

const values = [
  {
    icon: "🔍",
    title: "Transparency",
    description:
      "No hidden charges or surprises. All documents, measurements and legal details are shared upfront before you commit.",
  },
  {
    icon: "⚖️",
    title: "Integrity",
    description:
      "We follow strict ethical practices and only offer properties with clear titles and development potential.",
  },
  {
    icon: "🤝",
    title: "Client-Centric",
    description:
      "From site visits to registration, we provide personalized service tailored to your specific needs and goals.",
  },
  {
    icon: "🏙️",
    title: "Visionary",
    description:
      "We identify emerging locations before they become hotspots, giving our clients first-mover advantage.",
  },
  {
    icon: "📑",
    title: "Documentation",
    description:
      "Complete legal support with all necessary approvals, ensuring hassle-free ownership transfer.",
  },
  {
    icon: "💡",
    title: "Innovation",
    description:
      "Using technology like virtual tours and digital documentation to simplify the buying process.",
  },
];

export default WeAre;