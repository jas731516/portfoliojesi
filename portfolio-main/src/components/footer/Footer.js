import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";

import "./style.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="left"></div>
      <div className="center">
        <p> Copyrights &copy; 2024 All rights Reserved</p>
      </div>
      <div className="right">
        <a
          href="https://www.linkedin.com/in/jashima-yasmin-b-66ab3b283/"
          className="linked"
        >
          <FaLinkedin />
        </a>

        

       <a href="https://wa.me/9363319731" className="whatsapp" target="_blank" rel="noopener noreferrer">
  <FaSquareWhatsapp />
</a>

      </div>
    </div>
  );
};

export default Footer;
