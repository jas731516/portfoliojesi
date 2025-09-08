import React from 'react'
import profile from './../../assets/profile.jpg'
import Typist from '../helper/Typist'
import { FaGithub } from "react-icons/fa";
import { FaRegFileAlt } from "react-icons/fa";
import './style.css'




const Home = () => {
  return (
    <div className='home' id='home'>
      <div data-aos="fade-right" data-aos-duration="1000" className="home-left">
           <div className="info">
           <h3>Hii, My Name is <span>Jashima Yasmin B</span> </h3>
            <h3> and I am passionate</h3>
            <h2 className='type'><Typist  text='FrontEnd Developer' speed={100}/></h2>
           </div>
           <div className="social-media">
            <a href="https://drive.google.com/file/d/1x7tv6pwQdzmTyC87DWK2GWm3eD_sLsEE/view?usp=drivesdk">
            <button>
              <FaRegFileAlt/>  View Resume
            </button>
            </a>
            <a href="https://github.com/jas731516">
            <button>
               <FaGithub/>   Visit GitHub
            </button>
            </a>
            
           </div>
      </div>
      <div data-aos="fade-left" data-aos-duration="1000" className="home-right">
           <div className="img">
           <img src={profile} alt="" />
           </div>
      </div>
      <hr />
    </div>
    
  )
}

export default Home