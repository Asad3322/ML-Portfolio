import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./PortfolioHeader.css";

import img1 from "../components/assets/Task manager app.jpg";
import img2 from "../components/assets/Online learning platforms.jpg";
import img3 from "../components/assets/Real time chat app .jpg";
import img4 from "../components/assets/Image classification.jpg";
import img5 from "../components/assets/Stock price prediction.jpg";
import img6 from "../components/assets/Face Recognition System.jpg";

const projects = [
  {
    id: 1,
    title: "Task Manager App",
    category: "MERN",
    description:
      "A productivity app to manage tasks, deadlines, and progress tracking.",
    image: img1,
  },
  {
    id: 2,
    title: "Online Learning Platform",
    category: "MERN",
    description:
      "Web app for online courses with authentication and student dashboards.",
    image: img2,
  },
  {
    id: 3,
    title: "Real-Time Chat App",
    category: "MERN",
    description: "Chat application with real-time messaging and notifications.",
    image: img3,
  },
  {
    id: 4,
    title: "Image Classification",
    category: "ML",
    description: "A machine learning project classifying images using CNNs.",
    image: img4,
  },
  {
    id: 5,
    title: "Stock Price Prediction",
    category: "ML",
    description: "Predicting stock market trends with machine learning models.",
    image: img5,
  },
  {
    id: 6,
    title: "Face Recognition System",
    category: "ML",
    description:
      "Deep learning-based face recognition with OpenCV and TensorFlow.",
    image: img6,
  },
];

const PortfolioHeader = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="portfolio-section" id="portfolio">
      {/* Header */}
      <div className="portfolio-header" data-aos="fade-up">
        <h1 className="portfolio-title">Portfolio</h1>
        <p className="portfolio-subtitle">
          My portfolio showcases a collection of projects that highlight my
          expertise in the MERN stack and Machine Learning. From building
          responsive web applications to developing intelligent, data-driven
          solutions, each project reflects my commitment to solving problems
          through technology and creating impactful digital experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="portfolio-grid">
        {projects.map((project) => (
          <div className="portfolio-card" key={project.id} data-aos="fade-up">
            <div className="portfolio-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="portfolio-content">
              <span className="portfolio-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PortfolioHeader;
