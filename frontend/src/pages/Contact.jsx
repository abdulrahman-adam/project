import NewsLetterBox from "../components/NewsLetterBox";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import React from "react";

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={"CONTACTEZ"} text2={"NOUS"} />
      </div>
      <div className="my-10 flex flex-col md:flex-row justify-around items-center md:items-start gap-10 mb-28 px-4 sm:px-6 lg:px-12">
        {/* Image Section */}
        <img
          src={assets.contact_img}
          alt="Contact"
          className="w-full max-w-full md:max-w-[480px] rounded-xl shadow-md object-cover"
        />

        {/* Info Section */}
        <div className="flex flex-col justify-center items-start gap-4 text-center md:text-left">
          <p className="font-semibold text-xl sm:text-2xl text-gray-600">
            Our Store
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            1 rue de la paix <br /> 75001 Paris FRANCE
          </p>

          <p className="text-sm sm:text-base">
            <b className="text-blue-600">Téléphone: </b>
            <a href="tel:0651490377" className="hover:underline text-blue-600">
              0651490377
            </a>
          </p>

          <p className="text-sm sm:text-base">
            <b className="text-blue-600">Email: </b>
            <a
              href="mailto:info@ayacodia.com"
              className="hover:underline text-blue-600"
            >
              info@ayacodia.com
            </a>
          </p>

          <p className="font-semibold text-xl sm:text-2xl text-gray-600 mt-4">
            Careers at Ayacodia
          </p>
          <p className="text-gray-500 text-sm sm:text-base">
            Learn more about our teams and job openings.
          </p>

          <button className="mt-2 border border-black px-6 py-3 text-sm sm:text-base w-full sm:w-auto rounded-lg hover:bg-black hover:text-white transition-all duration-500">
            Explore Jobs
          </button>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  );
};

export default Contact;
