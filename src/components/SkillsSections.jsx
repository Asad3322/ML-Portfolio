import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import PureCounter from "@srexi/purecounterjs";
import "./SkillsSection.css";
import Client1 from "../components/assets/Client1.jpg";
import Client2 from "../components/assets/Client2.jpg";
import Client3 from "../components/assets/Client3.jpg";
import Client4 from "../components/assets/Client4.jpg";

const SkillsSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    // Reinitialize PureCounter on every render
    new PureCounter({
      once: false,
      pulse: 2,
    });
  }, []);

  const skills = [
    {
      name: "JavaScript",
      value: 85,
      desc: "Building interactive and dynamic applications.",
    },
    {
      name: "React.js",
      value: 80,
      desc: "Creating reusable UI components and SPAs.",
    },
    {
      name: "MERN Stack",
      value: 75,
      desc: "Full stack development with MongoDB, Express, React, Node.",
    },
    {
      name: "MongoDB",
      value: 70,
      desc: "Handling NoSQL databases and queries.",
    },
    {
      name: "Machine Learning",
      value: 65,
      desc: "Developing models for predictions and insights.",
    },
    {
      name: "UI/UX Design",
      value: 78,
      desc: "Designing user-friendly and aesthetic interfaces.",
    },
    {
      name: "Git & GitHub",
      value: 90,
      desc: "Version control and collaborative coding.",
    },
    {
      name: "Node.js",
      value: 80,
      desc: "Building scalable backend applications.",
    },
  ];

  return (
    <>
      {/* Skills Section */}
      <section className="skills-section">
        <div className="container section-title" data-aos="fade-up">
          <h1>Skills</h1>
          <p>
            I bring a versatile skill set that combines strong expertise in the
            MERN stack with a growing focus on Machine Learning. From building
            responsive front-end interfaces with React to designing scalable
            back-end systems using Node.js, Express, and MongoDB, I enjoy
            creating full-stack solutions that deliver real value. Alongside
            development, I explore Machine Learning models and data-driven
            techniques to build smarter, more efficient applications.
          </p>
        </div>

        <div className="container">
          <div className="row g-4">
            {skills.map((skill, index) => (
              <div
                className="col-md-6"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                key={index}
              >
                <div className="skill-box">
                  <h3>{skill.name}</h3>
                  <p>{skill.desc}</p>
                  <span className="text-end d-block">{skill.value}%</span>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow={skill.value}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      style={{ width: `${skill.value}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="stats-section dark-background py-5">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-center">
            {/* Avatars */}
            <div
              className="col-lg-4 mb-4 mb-lg-0"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="avatars d-flex align-items-center justify-content-center justify-content-lg-start flex-wrap">
                {[Client1, Client2, Client3, Client4].map((client, idx) => (
                  <img
                    key={idx}
                    src={client}
                    alt={`Client ${idx + 1}`}
                    className="rounded-circle me-2 mb-2"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      border: "2px solid #fff",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Counters */}
            <div className="col-lg-8">
              <div className="row text-center counters">
                <div
                  className="col-md-4"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="counter-box">
                    <i className="bi bi-star-fill"></i>
                    <h2>
                      <span
                        data-purecounter-start="0"
                        data-purecounter-end="185"
                        data-purecounter-duration="2"
                        className="purecounter"
                      ></span>
                      +
                    </h2>
                    <p>Nemo enim ipsam</p>
                  </div>
                </div>

                <div
                  className="col-md-4"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="counter-box">
                    <i className="bi bi-graph-up"></i>
                    <h2>
                      <span
                        data-purecounter-start="0"
                        data-purecounter-end="32"
                        data-purecounter-duration="2"
                        className="purecounter"
                      ></span>
                      K
                    </h2>
                    <p>Voluptatem sequi</p>
                  </div>
                </div>

                <div
                  className="col-md-4"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="counter-box">
                    <i className="bi bi-people-fill"></i>
                    <h2>
                      <span
                        data-purecounter-start="0"
                        data-purecounter-end="128"
                        data-purecounter-duration="2"
                        className="purecounter"
                      ></span>
                      +
                    </h2>
                    <p>Dolor sit consectetur</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SkillsSection;
