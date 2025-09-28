import React from 'react'
import "./Footer.css"
import footer from "../../assets/footer_logo.svg"
import user_icon from "../../assets/user_icon.svg"


const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <img src={footer} alt="footer" />
                <p>I am a frontend developer from,INR with  1 year of experience in companies.</p>
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <img src={user_icon} alt="user image" />
                    <input type="email" placeholder='Enter Your email' />
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
<hr/>
<div className="footer-bottom">
    <p className="footerbottom-left">@ 2025 Sneha Gupta,All rights reserved.</p>
    <div className="footer-bottom-right">
        <p> Term of Services </p>
        <p> Privacy Policy</p>
        <p> Contact with me</p>
    </div>
</div>
    </div>
  )
}

export default Footer