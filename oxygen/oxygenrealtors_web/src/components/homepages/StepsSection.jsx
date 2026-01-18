import React from "react";
import smsIcon from '../../assets/images/smsIcon.png'
import messageIcon from '../../assets/images/messageIcon.png'
import pencilIcon from '../../assets/images/pencilIcon.png'

export default function StepsSection() {
  return (
    <section className="py-12 px-4 md:px-16">
      <p className="text-sm text-gray-500 text-center">Three simple steps. Just a few minutes.</p>
      <h2 className="text-3xl md:text-4xl font-bold my-4 text-black text-center">
        Everything should be this easy.
      </h2>

      <div className="mx-auto mt-15 px-4 md:px-8 lg:px-12 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-15">
        {/* Step 1 */}
        <div className="flex flex-col items-start space-y-4">
          <img src={messageIcon} alt="Message Icon" className="w-10 h-10" />
          <h3 className="font-semibold text-lg text-black">Tell us what you need</h3>
          <p className="text-sm text-gray-500 max-w-xs">
            Share your property preferences — location, budget, type — so we can tailor the search just for you.
          </p>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-start space-y-4">
          <img src={smsIcon} alt="File Icon" className="w-10 h-10" />
          <h3 className="font-semibold text-lg text-black">Review custom listings</h3>
          <p className="text-sm text-gray-500 max-w-xs">
            Browse through handpicked property options and get real-time pricing and availability.
          </p>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-start space-y-4">
          <img src={pencilIcon} alt="Pen Icon" className="w-10 h-10" />
          <h3 className="font-semibold text-lg text-black">Close the deal</h3>
          <p className="text-sm text-gray-500 max-w-xs">
            Finalize the paperwork, negotiate with confidence, and get the keys to your new property — stress-free.
          </p>
        </div>
      </div>
    </section>
  );
}
