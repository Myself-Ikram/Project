import React from 'react';
import contactBanner from '../../assets/images/contactbanner.png';

const ContactBanner = () => {
  return (
    <div
      className="hero min-h-[50vh] relative"
      style={{
        backgroundImage: `url(${contactBanner})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">Contact us</h1>
        </div>
      </div>
    </div>
  );
};

export default ContactBanner;
