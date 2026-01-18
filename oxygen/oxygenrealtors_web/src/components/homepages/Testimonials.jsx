import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "Lakshmi Devi",
    title: "Retired Teacher",
    message:
      "Buying a plot was a dream I had for years. Thanks to Oxygen realtors, I felt very good about purchasing the land. I'm planning to build my retirement home there soon!",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Arjun P",
    title: "NRI Investor",
    message:
      "As an NRI, I was worried about buying land remotely. But their team helped me every step of the way from virtual tours to documentation. Totally hassle-free and reliable experience!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sneha & Ramesh",
    title: "Bengaluru",
    message:
      "We recently bought a plot for our future home through this website. The service, support, and clarity they offered were truly outstanding. It gave us the confidence to invest without any hesitation.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Manoj B",
    title: "Anantapur",
    message:
      "I had my doubts before buying a plot online, but the team was incredibly professional. They arranged site visits, explained every detail patiently, and helped me finalize a great plot. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    name: "Kavitha R",
    title: "Hyderabad",
    message:
      "I was searching for the right investment opportunity, and I'm so glad I found this site. The entire plot-buying process was smooth and transparent. The location is perfect, and all legal documents were provided on time!",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
  },
];

const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        right: "-25px",
        background: "#3B82F6",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1,
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-white"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
};

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        left: "-25px",
        background: "#3B82F6",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1,
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-white"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
};

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What Our Clients Say
          </h2>
          <div className="w-20 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied customers about their experiences with our services
          </p>
        </div>

        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="px-4 h-full focus:outline-none">
  <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col h-full min-h-[360px] transition-all duration-300 hover:shadow-xl hover:transform hover:-translate-y-1">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
                  />
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-blue-500 font-medium">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
                <div className="flex-grow">
                  <p className="text-gray-600 leading-relaxed mb-6">
                    "{testimonial.message}"
                  </p>
                </div>
                <div className="flex justify-end">
                  <svg
                    className="w-8 h-8 text-blue-100"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;