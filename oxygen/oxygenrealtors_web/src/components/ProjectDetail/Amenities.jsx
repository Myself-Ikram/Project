import React from 'react';
import waterIcon from '../../assets/amenities/amenities1.png';
import powerIcon from '../../assets/amenities/amenities2.png';
import roadIcon from '../../assets/amenities/amenities3.png';
import securityIcon from '../../assets/amenities/amenities4.png';
import greenIcon from '../../assets/amenities/amenities5.png';

const AmenitiesSection = () => {
  const amenityImages = [
    { src: waterIcon, alt: 'Water Amenity' },
    { src: powerIcon, alt: 'Electricity Amenity' },
    { src: roadIcon, alt: 'Roads Amenity' },
    { src: securityIcon, alt: 'Security Amenity' },
    { src: greenIcon, alt: 'Green Spaces Amenity' },
  ];

  return (
    <div className="flex flex-col items-center p-4 mt-5">
      <h2 className="text-3xl font-bold mb-6">Amenities</h2>

  <div className="w-full max-w-5xl bg-white rounded-lg p-6 flex justify-around items-center space-x-4 shadow-[0_0_10px_rgba(0,0,0,0.15)]">
        {amenityImages.map((image, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={image.src}
              alt={image.alt}
              className="w-20 h-20 object-contain mb-2" // Adjust w- and h- as needed for your image sizes
            />
            {/* You can add text labels here if needed, e.g., <span className="text-sm">{image.label}</span> */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesSection;