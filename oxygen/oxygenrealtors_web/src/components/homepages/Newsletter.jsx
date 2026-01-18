import React from "react";
import newsletter from "../../assets/images/newsletterimage.png"; // Your house image

export default function Newsletter() {
  return (
    <div className="bg-gradient-to-r from-[#C1DEE8] to-[#FBD9B9] rounded-xl overflow-hidden mt-5 mx-3 md:mx-10 shadow-md mb-5">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full px-6 md:px-25 ">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 space-y-6 text-left">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
            Subscribe to Our Real Estate Newsletter
          </h2>
          <p className="text-gray-700 text-sm md:text-base max-w-md">
            Stay updated with the latest property listings, market trends, and expert tips to help you find your dream home or make smart investments.
          </p>

          {/* Email Input with Button */}
        <div className="flex flex-col sm:flex-row items-stretch gap-0  sm:gap-0 mt-4 bg-white rounded-full overflow-hidden shadow-md w-full sm:max-w-md">
  <input
    type="email"
    placeholder="Enter your email"
    className="w-full md:flex-1 px-6 py-2 outline-none text-sm rounded-full md:rounded-none"
  />
  <button className="w-full md:w-auto bg-black text-white px-5 py-2 text-sm font-semibold rounded-full md:rounded-r-full md:rounded-l-none mt-2 md:mt-0">
    Get a Quote
  </button>
</div>

        </div>

        {/* Right Image */}
        <div className="flex justify-center mb-8 md:mb-0 mr-10">
          <img
            src={newsletter}
            alt="Modern House"
            style={{ width: "400px", height: "400px" }}
            className="max-w-md md:max-w-lg rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
