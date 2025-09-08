import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./AboutSection.css";
import profileImage from "../components/assets/image.jpg";

const AboutSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const highlights = [
    {
      icon: "bi bi-stack",
      title: "MERN Stack",
      desc: "Building scalable full-stack web applications.",
      delay: 120,
    },
    {
      icon: "bi bi-cpu",
      title: "Machine Learning Engineer",
      desc: "Designing intelligent, data-driven solutions.",
      delay: 180,
    },
    {
      icon: "bi bi-layout-text-window",
      title: "UI/UX",
      desc: "Crafting clean and intuitive user experiences.",
      delay: 240,
    },
    {
      icon: "bi bi-code-slash",
      title: "React.js",
      desc: "Developing fast and interactive front-end apps.",
      delay: 300,
    },
  ];

  return (
    <section className="about-section">
      <div className="about-intro">
        <div className="about-left">
          <span className="eyebrow">Hello there</span>
          <h2 className="headline">
            Hi, I'm Brandon - a calm-minded creative developer crafting serene
            digital journeys
          </h2>
          <p className="lead">
            With a strong foundation in the MERN stack and a growing passion for
            Machine Learning, I focus on creating applications that are both
            functional and impactful. I enjoy tackling challenges with
            problem-solving approaches, building scalable solutions, and
            integrating modern technologies to deliver seamless user
            experiences.
          </p>
          <p>
            Beyond development, I am passionate about analyzing data, training
            ML models, and applying AI-driven techniques to solve real-world
            problems. My goal is to combine full-stack development with
            intelligent systems to build innovative, future-ready solutions that
            empower businesses and users alike.
          </p>
        </div>

        <div className="about-right">
          <figure className="profile-figure">
            <img
              src={profileImage}
              alt="Brandon Portrait"
              className="profile-photo"
            />
          </figure>
        </div>
      </div>

      <div className="container about-highlights">
        <div className="row g-4">
          {highlights.map((item, index) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={item.delay}
              key={index}
            >
              <div className="highlight-card">
                <i className={item.icon}></i>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="tagline" data-aos="fade-up" data-aos-delay="400">
          "Building clean and meaningful experiences through thoughtful code and
          quiet design."
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
