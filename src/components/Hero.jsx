import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Hero.css";

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const typed = new Typed(typedRef.current, {
      strings: [
        "UI/UX Designer",
        "Web Developer",
        "Digital Artist",
        "Machine Learning Engineer",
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
        <div className="row gy-4 justify-content-center">
          {/* Single column - Text only */}
          <div className="col-lg-8 text-center">
            <div className="hero-content">
              <h1 data-aos="fade-up" data-aos-delay="200">
                Hello, I'm <span className="highlight">John</span>
              </h1>

              <h2 data-aos="fade-up" data-aos-delay="300">
                Creative <span ref={typedRef}></span>
              </h2>

              <p data-aos="fade-up" data-aos-delay="400">
                A passionate developer specializing in the MERN stack and
                Machine Learning, focused on creating modern, scalable, and
                intelligent applications. Skilled in building responsive web
                solutions with React, Node.js, Express, and MongoDB.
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
                className="social-links mt-4 d-flex gap-3 justify-content-center"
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
        </div>
      </div>
    </section>
  );
};

export default Hero;
