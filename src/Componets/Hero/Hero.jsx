import React from "react";
import "./Hero.css";
import profile_img from "../../assets/profile.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="hero" className="hero">
      <img
        src={profile_img}
        style={{ height: "300px", width: "300px", borderRadius: "50%" }}
        alt="profile image"
      />
      <h1>
        
        <span>I'm Sneha Gupta,</span>frontend devloper based in INR
      </h1>
      <p> I am frontend devlovper from INDIA with 1 year experience </p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with ME
          </AnchorLink>
        </div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;
