import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ContactHeader.css";

const ContactHeader = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="contact-section" id="contact">
      <div className="contact-header" data-aos="fade-up">
        <h2>Contact</h2>
        <p>
          I’m always open to discussing new projects, creative ideas, or
          collaboration opportunities. Whether you’re looking for a developer to
          bring your vision to life or want to connect about Machine Learning
          and MERN stack solutions, feel free to reach out—I’d love to hear from
          you.
        </p>
      </div>

      <div className="contact-container">
        {/* Left Side - Contact Info */}
        <div className="contact-info" data-aos="fade-up" data-aos-delay="200">
          <h3>Contact Info</h3>
          <p>
            Feel free to reach out using the details below. I usually respond
            within 24 hours.
          </p>

          <div className="info-item" data-aos="fade-up" data-aos-delay="300">
            <div className="icon-box">
              <i className="bi bi-geo-alt"></i>
            </div>
            <div className="content">
              <h4>Location</h4>
              <p>123 Main Street</p>
              <p>New York, NY 10001</p>
            </div>
          </div>

          <div className="info-item" data-aos="fade-up" data-aos-delay="400">
            <div className="icon-box">
              <i className="bi bi-telephone"></i>
            </div>
            <div className="content">
              <h4>Phone Number</h4>
              <p>+1 810-476-5705</p>
            </div>
          </div>

          <div className="info-item" data-aos="fade-up" data-aos-delay="500">
            <div className="icon-box">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="content">
              <h4>Email Address</h4>
              <p>brandon.johnson@gmail.com</p>
              <p>contact@brandonjohnson.dev</p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form" data-aos="fade-up" data-aos-delay="300">
          <h3>Get In Touch</h3>
          <p>
            Send me a quick message using the form below, and I’ll get back to
            you shortly.
          </p>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" className="send-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactHeader;
