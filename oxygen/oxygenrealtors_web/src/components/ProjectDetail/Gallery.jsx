import React from 'react';

import largePlotImage from '../../assets/gallery/larger.png';
import plotBoundaries from '../../assets/gallery/small1.png';
import roadsPlots from '../../assets/gallery/small2.png';
import aerialDevelopment from '../../assets/gallery/small3.png';
import openPlots from '../../assets/gallery/small4.png';
import { hosturl } from '../../libs/Constant';

const GallerySection = ({ ventureData }) => {
  const galleryImagesData = [
    { src: largePlotImage, alt: 'Panoramic view of a residential plot' },
    { src: plotBoundaries, alt: 'Aerial view of a plot with marked boundaries' },
    { src: roadsPlots, alt: 'Roads and developed plots from above' },
    { src: aerialDevelopment, alt: 'Green landscape with developing structures' },
    { src: openPlots, alt: 'Wide view of empty plots ready for construction' },
  ];

  if (!galleryImagesData || galleryImagesData.length === 0) {
    return <div className="text-center p-8">No gallery images to display.</div>;
  }

  const mainImage = ventureData?.venture_id?.gallery?.[0];
  const smallImages = ventureData?.venture_id?.gallery?.slice(1);
  if (ventureData?.venture_id?.gallery?.length === 0) {
    return null
  }
  return (
    <div className="flex flex-col items-center p-4 py-8">
      <h2 className="text-3xl font-bold mb-8">Gallery</h2>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Large Image - takes left half */}
        <div>
          <img
            src={`${hosturl}${mainImage}`}
            alt={'main image'}
            className="w-full h-full object-cover rounded-lg shadow-md"
            style={{ minHeight: '500px' }}

          />
        </div>

        {/* Right side - grid of 2x2 small images */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          {smallImages?.map((image, index) => (
            <div key={index} className="w-full h-full">
              <img
                src={`${hosturl}${image}`}
                alt={'NA'}
                className="w-full h-full object-cover rounded-lg shadow-md"
                style={{ minHeight: '220px', width: '450px' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GallerySection;
