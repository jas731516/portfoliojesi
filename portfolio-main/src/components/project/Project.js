import React from "react";
import { FaCode } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import hulu from "../../assets/project/hulu.jpg";
import shoeMart from "../../assets/project/shoe.PNG";
import Restaurent from "../../assets/project/rest.PNG";
import MovieStore from "../../assets/project/movie.PNG";
import metube from "../../assets/project/jewls.png";
import sps from "../../assets/project/sps.PNG";
import "./style.css";

const Project = () => {
  return (
    <div className="project" id="project">
      <h2>Projects</h2>
      <div data-aos="zoom-in-left" className="card"  data-aos-duration="2000">
        <div className="card-top">
          <img src={metube} alt="" />

          <div className="card-detail">
            <h2>jelwerrywebsite</h2>
            <p>
              A modern jewelry website with intuitive categories, smart filters, favourites, and an easy “Add to Bag → Place Order” checkout flow for a seamless shopping experience.
            </p>
            <div className="links">
              <a href="https://github.com/jas731516/jewelry">
                <FaCode /> View Code
              </a>
              <a href="https://jelwerrywebsite.netlify.app/">
                <FaEye /> View Live
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
