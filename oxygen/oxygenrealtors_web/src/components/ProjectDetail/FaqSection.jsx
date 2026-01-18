import React from 'react';
import { FaQuestionCircle } from 'react-icons/fa'; // Using Font Awesome question circle icon
import Colors from '../../libs/colors';

const FAQSection = ({ faqs }) => {

  return (
    <div className="flex flex-col items-center">
      {faqs?.length > 0 && <> <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>

        <div className="w-full max-w-4xl">
          {[...faqs]?.map((faq, index) => (
            <div
              key={index}
              className="collapse collapse-plus bg-base-100 mb-4 shadow-md rounded-box bg-white "
            >
              <input
                type="radio"
                name="my-accordion-3"
                id={`faq-${index}`}
                defaultChecked={index === 0}
              />

              <label
                htmlFor={`faq-${index}`}
                className="collapse-title text-lg font-medium flex items-center"
              >
                <FaQuestionCircle
                  className="text-xl mr-2"
                  style={{ color: Colors.primary3 }}
                />
                {faq.question}
              </label>
              <div className="collapse-content">
                <p className="pl-8">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div></>}
    </div>
  );
};

export default FAQSection;
