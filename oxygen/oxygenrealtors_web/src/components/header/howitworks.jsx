import React from "react";
import Header from "./header";
import FooterSection from "../footer/footersection";
import image from '../../assets/images/howitworks.png'
import Colors from "../libs/colors";
export default function HowitWorks() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

  <div className="flex-grow px-6 py-8">
  <p className="text-2xl font-semibold mb-2 text-center" style={{color:Colors.primary1}}>Let's see how it works</p>
  <p className="text-center">
    Planning your event has never been easier. Just follow these simple steps to select
  </p>
  <p className="text-center">
    your menu, set your event details, make a secure payment, and sit back while we take care of the
  </p>
  <p className="text-center">
    rest—delicious food delivered right on time!
  </p> 

  <img src={image} alt="How it works" className="mx-auto mt-6 w-full max-w-4xl" />

  <div className="text-center mt-6">
    <button style={{backgroundColor:Colors.primary1}} className="hover:bg-red-700 text-white font-semibold py-2 px-7 rounded-[5px] transition duration-200">
      Request a Booking
    </button>
  </div>
</div>



      <FooterSection />
    </div>
  );
}
