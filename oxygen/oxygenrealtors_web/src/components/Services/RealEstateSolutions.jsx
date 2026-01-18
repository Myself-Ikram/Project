import React from 'react';
import solutionsimage from '../../assets/images/solutionsimage1.png'

const RealEstateSolutions = () => {
  return (
    <div className="container mx-auto p-4 py-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Comprehensive Real Estate Solutions
      </h2>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-x-4 mt-4">
        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center mb-4 md:mb-0 md:ml-10">
  <div className="avatar">
    <div className="w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden shadow-lg flex-shrink-0">
      <img
        src={solutionsimage}
        alt="Green paddy fields"
        className="w-full h-full object-cover"
      />
    </div>
  </div>
</div>

        {/* Text Content Section */}
        <div className="md:text-left ml-10">
          <p className="text-lg leading-relaxed text-gray-700 m-0 p-0">
            Our services include residential and commercial property sales,
            property leasing, real estate consultation, legal assistance,
            site visits, and project marketing. Whether you're looking for your
            dream home, the perfect investment opportunity, or land to
            build your vision, we deliver seamless, trustworthy, and client-
            focused solutions.
          </p>
          <br />
          <p className="text-lg leading-relaxed text-gray-700">
            We take pride in our in-depth market knowledge and commitment to
            understanding each client’s unique needs. Our team of experienced
            professionals is here to guide you every step of the way — from
            shortlisting properties and conducting negotiations to handling
            documentation and post-sale support.
          </p>
          <br />
        </div>
      </div>
    </div>
  );
};

export default RealEstateSolutions;
