import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./ServicesHeader.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const servicesData = [
  {
    icon: "bi-code-slash",
    title: "Custom Web Development",
    description:
      "We build responsive, scalable, and high-performance websites tailored to your business needs.",
  },
  {
    icon: "bi-phone",
    title: "Mobile App Development",
    description:
      "Create smooth, responsive, and engaging mobile apps for iOS and Android platforms.",
  },
  {
    icon: "bi-bar-chart-line",
    title: "SEO & Digital Marketing",
    description:
      "Improve your online visibility and reach your target audience effectively with data-driven strategies.",
  },
  {
    icon: "bi-brush",
    title: "UI/UX Design",
    description:
      "Design intuitive and modern interfaces that enhance user experience and engagement.",
  },
  {
    icon: "bi-server",
    title: "MERN Stack Development",
    description:
      "Develop full-stack web applications using MongoDB, Express, React, and Node.js with clean architecture and scalable solutions.",
  },
  {
    icon: "bi-cpu",
    title: "Machine Learning Solutions",
    description:
      "Implement predictive models and AI solutions to analyze data, automate tasks, and optimize business processes.",
  },
];

const ServicesHeader = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="services-section">
      {/* Header */}
      <div className="services-header" data-aos="fade-up">
        <h2 className="services-title">Our Services</h2>
        <div className="services-underline"></div>
        <p className="services-subtitle">
          We provide a wide range of services to help your business grow and succeed. Explore what we offer below.
        </p>
      </div>

      {/* Service Cards */}
      <div className="services-cards container">
        {servicesData.map((service, index) => (
          <div
            className="service-item"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150} // staggered animation
          >
            <div className="service-icon">
              <i className={`bi ${service.icon}`}></i>
            </div>
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesHeader;
