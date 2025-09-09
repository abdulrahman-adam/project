import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import React from "react";

const Footer = () => {
  return (
    <div>
        <div>
        <p className="py-5 text-sm text-center text-red-600">
          Copyright 2025 @ ayacodia.com Tous droits réservés
        </p>
        <hr />
      </div>
      <div
        className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm"
        style={{
          backgroundColor: "#131A22",
          color: "white",
          padding: "11px 10px",
          margin: "0px"
        }}
      >
        <div>
          <Link to="/">AYACODIA</Link>
          <p className="w-full md:w-2/3 text-gray-600">
            Chez <span className="font-bold">Ayacodia</span>, nous misons sur un
            style intemporel, le confort et la qualité. Découvrez notre
            collection pour hommes, femmes et enfants, confectionnée avec soin
            pour chaque saison.
          </p>
        </div>

        <div>
          <p className="text-x1 font-medium mb-5">AYACODIA</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-x1 font-medium mb-5">ENTRER EN CONTACT</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              <a
                href="tel:0651490377"
                className="hover:underline"
                style={{ color: "royalblue" }}
              >
                0651490377
              </a>
            </li>

            {/* Email - opens mail client */}
            <li>
              <a
                href="mailto:info@ayacodia.com"
                className="hover:underline"
                style={{ color: "royalblue" }}
              >
                info@ayacodia.com
              </a>
            </li>
          </ul>
        </div>
      </div>
    
    </div>
  );
};

export default Footer;
