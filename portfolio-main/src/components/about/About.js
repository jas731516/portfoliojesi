import React from 'react'
import Typist from '../helper/Typist'
import './style.css'

const About = () => {
  return (
    <div className='about' id='about'>
        <h1>About Me</h1>
        <div data-aos='zoom-in' data-aos-duration="1000" className="objective">
            <h3>Objective</h3>
            <p>Hello, I'm Jashima Yasmin, a passionate Frontend Developer with 1 year of hands-on experience in building responsive and user-friendly web applications. With strong expertise in HTML, CSS, JavaScript, and React, I focus on delivering clean, efficient, and visually engaging solutions. I continuously enhance my skills through real-world projects and problem-solving. I’m seeking opportunities where I can contribute my creativity, technical knowledge, and adaptability to develop modern, high-quality digital experiences.</p>
            <h3>Education</h3>
        </div>
        
        <div className="education">
        
            <div data-aos="fade-right" data-aos-duration="1600" className="card">
                <h2>B.Sc Computer Science</h2>
                <h3>Jamal Mohamed College</h3>
                <h4>Bharathidasan University</h4>
                <h5>2021-2024</h5>
            </div>
            <div className="card" data-aos-duration="1600" data-aos="fade-right">
                <h2>Higher Secondary Education</h2>
                <h3>Higher Secodary School</h3>
                <h4>J.C.Kumarappa Matric Hr.sec, School</h4>
                <h5>2019-2021</h5>
            </div>
            <div className="card" data-aos-duration="1600" data-aos="fade-right">
                <h2>Higher Education</h2>
                <h3>Muvendar Matric Hr.sec, School</h3>
                <h5>2018-2019</h5>
            </div>
        </div>
    </div>
  )
}

export default About