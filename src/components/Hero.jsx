import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Hero.css";
import image from "../components/assets/image.jpg";

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const typed = new Typed(typedRef.current, {
      strings: [
        "UI/UX Designer",
        "Web Developer",
        "Digital Artist",
        "Brand Strategist",
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="hero py-5">
      <div className="container">
        <div className="row gy-4 align-items-center">
          {/* Left column - Text */}
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="hero-content">
              <h1 data-aos="fade-up" data-aos-delay="200">
                Hello, I'm <span className="highlight">Brandon Johnson</span>
              </h1>

              <h2 data-aos="fade-up" data-aos-delay="300">
                Creative <span ref={typedRef}></span>
              </h2>

              <p data-aos="fade-up" data-aos-delay="400">
                A passionate developer specializing in the MERN stack and
                Machine Learning, focused on creating modern, scalable, and
                intelligent applications. Skilled in building responsive web
                solutions with React, Node.js, Express, and MongoDB
              </p>

              <div
                className="hero-actions mt-3"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <a href="#portfolio" className="btn btn-primary me-3">
                  View My Work
                </a>
                <a href="#contact" className="btn btn-outline-light">
                  Get In Touch
                </a>
              </div>

              <div
                className="social-links mt-4 d-flex gap-3"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-twitter"></i>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-github"></i>
                </a>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-dribbble"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right column - Image + Floating Elements */}
          <div className="col-lg-6 order-1 order-lg-2">
            <div
              className="hero-image text-center position-relative"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <img
                src={image}
                alt="Brandon Johnson"
                className="img-fluid hero-img d-block mx-auto"
              />

              <div className="floating-elements">
                <div
                  className="floating-card design"
                  data-aos="fade-left"
                  data-aos-delay="700"
                >
                  <i className="bi bi-palette"></i>
                  <span>Design</span>
                </div>
                <div
                  className="floating-card code"
                  data-aos="fade-right"
                  data-aos-delay="800"
                >
                  <i className="bi bi-code-slash"></i>
                  <span>Code</span>
                </div>
                <div
                  className="floating-card develop"
                  data-aos="fade-up"
                  data-aos-delay="900"
                >
                  <i className="bi bi-laptop"></i>
                  <span>Develop</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
