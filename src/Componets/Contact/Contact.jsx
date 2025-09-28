import React from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "3282e610-84bf-4511-8a0e-214f7cee2e7d");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    // if (res.success) {
    //   console.log("Success", res);
    // }
    if (res.success) {
  console.log("Success", res);
  alert("Form submitted successfully!");
} else {
  console.error("Submission failed:", res);
  alert("Form submission failed. Please try again.");
}

  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="theme image" />
      </div>
      <div className="contact_section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            
            I'm currently avaliable to take on new project so feel free to send
            me a message about anything that you want me to work on, you can  contact anytime.
          </p>
          <din className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="mail_image" />
              <p>Snehagp482@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt=" call_icon" /> <p>+91-900-656-33</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="location icon" /> <p>Noida ,INR</p>
            </div>
          </din>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
            <label>Your Name</label>
            <input type="text" placeholder="neter your name"  name="name"/>
            <label>Your Email</label>
            <input type="email" placeholder="neter your Email"  name="email"/>
          <label>Write your message here</label>
          <textarea name="message"  rows="8" placeholder="enter your message"></textarea>
          <button type="submit" className="contact-submit">Submit now</button>     
             </form>
      </div>
    </div>
  );
};

export default Contact;
