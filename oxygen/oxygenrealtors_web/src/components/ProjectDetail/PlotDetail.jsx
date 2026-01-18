import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useParams } from 'react-router-dom';
import { hosturl } from '../../libs/Constant';
import Header from '../header/header';
import Footer from '../footer/footersection';
import Colors from '../../libs/colors';
import AmenitiesSection from './Amenities';
import FAQSection from './FaqSection';
import GallerySection from './Gallery';
import VentureArch from './Venture';
import { useNavigate } from 'react-router-dom';

const VentureDetailCard = () => {
  const navigate = useNavigate();
  const [ventureData, setVentureData] = useState(null);
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get('id'); // "687a68b1ba8727de6d1f3367"

  // Fetch venture details using the provided ID
  useEffect(() => {
    const fetchVentureDetails = async () => {
      try {
        const response = await axios.get(
          `${hosturl}/unregistered/venture/design/${id}`
        );
        if (response.data?.message === 'Success') {
          setVentureData(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching venture details:', error);
      } finally {
        setLoading(false);
      }
    };
    const fetchVentureFaqs = async () => {
      try {
        const response = await axios.get(
          `${hosturl}/unregistered/venture/faqs/${id}`
        );
        if (response.data) {
          setFaqs(response.data);
        }
      } catch (error) {
        console.error('Error fetching venture details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchVentureDetails();
      fetchVentureFaqs()
    }
  }, [id]);
  // If id is not present, redirect to home
  useEffect(() => {
    if (!id) {
      navigate('/', { replace: true });
    }
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh]">
        {/* Spinner */}
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-500 mb-4" style={{ borderColor: "#3993DD transparent #3993DD transparent" }}></div>
        <div className="mt-2 text-gray-600 font-medium text-lg">Loading venture details...</div>
      </div>
    );
  }
  const venture = ventureData?.venture_id;
  if (!venture) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M5.07 19h13.86M4 6h16l-1.293 12.707A2 2 0 0116.713 21H7.287a2 2 0 01-1.994-2.293L4 6z" />
        </svg>
        <div className="text-red-600 text-xl font-semibold">No venture data found.</div>
        <div className="text-gray-500">Please check the project link or try again later.</div>
      </div>
    );
  }


  return (
    <div className="w-full">
      <Header />

      <div
        className="relative h-[400px] w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${hosturl}${venture.image})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-40 z-0"></div>

        {/* Project Name in Center */}
        <h1 className="relative z-10 text-white text-3xl md:text-5xl font-extrabold tracking-wide text-center uppercase">
          {venture.name || 'Project Name'}
        </h1>


        {/* Details at Bottom of Banner */}
        {/* <div className="absolute bottom-4 w-full px-4 md:px-10 flex  text-white text-sm z-10 gap-15">
          <div>Price: <span className="font-medium">On Request</span></div>
          <div>Unit Size: <span className="font-medium">{venture.unitSize} sq-ft</span></div>
          <div>Configuration: <span className="font-medium">3, 4, 5 BHK</span></div>
        </div> */}
      </div>


      {/* Breadcrumb Info */}
      <div className="px-4 py-2 text-sm text-gray-700">
        {venture.name} &gt;&gt; Plots for Sale in {venture.location}
      </div>

      {/* Project Summary */}
      <div className="px-4 mt-4">
        <h2 className="text-2xl font-semibold mb-2">Project View</h2>
        <h3 className="text-3xl font-bold uppercase mb-2 text-center mt-10" style={{ color: Colors.primary3 }}>
          {venture.name}
        </h3>
        <p className="text-gray-600 leading-relaxed text-center max-w-4xl mx-auto ">
          {venture.description ||
            `This is a thoughtfully designed real estate development project located in the heart of the city. Spread across ${venture.developmentSize} acres, it offers units of ${venture.unitSize} Sq.yd and is ideal for investors, families, and professionals alike.`}
        </p>
      </div>

      <AmenitiesSection />
      <VentureArch ventureData={ventureData} />
      <div className="px-4 py-8">
        {/* <h2 className="text-2xl font-semibold mb-4 text-center">Project Location</h2> */}
        {/* <div className="w-full h-[400px] max-w-6xl mx-auto shadow-lg rounded-lg overflow-hidden"> */}
        {/* <iframe
            title="Project Location"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={venture?.locationUrl || `https://maps.google.com/maps?q=hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          ></iframe> */}
        {/* </div> */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-6xl mx-auto">

          {/* Map/Iframe Section */}
          <div
            className="h-[400px] shadow-lg rounded-lg overflow-hidden"
            dangerouslySetInnerHTML={{ __html: venture?.locationUrl }}
          ></div>
          {/* FAQ Section */}
          <div>
            <FAQSection faqs={faqs} />
          </div>
        </div>
      </div>
      <GallerySection ventureData={ventureData} />
      <Footer />
    </div>
  );
};

export default VentureDetailCard;
