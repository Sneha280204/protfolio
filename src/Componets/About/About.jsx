import React from 'react'
import "./About.css"
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_image from "../../assets/profile.jpg"

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt=" theme" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_image} style={{height:"500px",width:"400px", borderRadius:"10px"}} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p> i am an experienced frontend Developer with over a decode of professional expertise in the field.Throughout my carreer. i have had the privilege of collaborating with prestigious organization contributing to their success and growth.</p>
                    <p> My passion for frontend Develoment is not only reflected in my extensive experience but also in the enthusiaasm and dedication  i bring to each project </p>
                </div>
                <div className="about-skills">
                    <div className="about-skill">
                        <p>HTML & CSS </p><hr  style={{width:"50%"}}/> 
                    </div>
                    <div className="about-skill">
                        <p>Javascript</p><hr  style={{width:"70%"}}/> 
                    </div><div className="about-skill">
                        <p>React </p><hr  style={{width:"60%"}}/> 
                    </div><div className="about-skill">
                        <p>Next js </p><hr  style={{width:"50%"}}/> 
                    </div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>1+</h1>
                <p>YEAR OF EXPERIMENT</p>
            </div><hr />
            <div className="about-achievement">
                <h1>15+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>10+</h1>
                <p>HAPPY CLIENTS</p>
            </div>
        </div>
    </div>
  )
}

export default About