import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper"; // Works in Swiper v9
import "bootstrap-icons/font/bootstrap-icons.css";
import "./TestimonialHeader.css";

import Client1 from "../components/assets/Client1.jpg";
import Client2 from "../components/assets/Client2.jpg";
import Client3 from "../components/assets/Client3.jpg";
import Client4 from "../components/assets/Client4.jpg";

const testimonials = [
  {
    text: "Brandon is an exceptional developer. He delivered our project ahead of schedule and implemented complex features with ease. His MERN stack expertise really shows in the quality of his work.",
    name: "Saul Goodman",
    role: "CEO & Founder",
    img: Client1,
  },
  {
    text: "Working with Brandon was a great experience. His problem-solving skills and creative approach helped us transform our design ideas into a beautiful, functional web application.",
    name: "Sara Wilsson",
    role: "Designer",
    img: Client2,
  },
  {
    text: "I was impressed by Brandon’s ability to understand business needs and translate them into effective technical solutions. His work boosted our online store’s performance significantly.",
    name: "Jena Karlis",
    role: "Store Owner",
    img: Client3,
  },
  {
    text: "Brandon is reliable, professional, and highly skilled. As a freelancer, I admire his passion for learning new technologies and delivering clean, scalable solutions.",
    name: "Matt Brandon",
    role: "Freelancer",
    img: Client4,
  },
];

const TestimonialHeader = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="testimonial-section py-5">
      <div className="container">
        {/* Section Header */}
        <div className="section-title text-center mb-5" data-aos="fade-up">
          <h2>Testimonials</h2>
          <p>
            Here’s what clients and colleagues say about my work. I’m grateful for the trust they’ve placed in me and proud to have delivered solutions that combine creativity, problem-solving, and technical expertise.

          </p>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="d-flex flex-column flex-lg-row align-items-center justify-content-center">
                {/* Text Content */}
                <div className="testimonial-content col-lg-6 mb-3 mb-lg-0" data-aos="fade-right">
                  <p>
                    <i className="bi bi-quote quote-icon-left"></i>
                    <span>{testimonial.text}</span>
                    <i className="bi bi-quote quote-icon-right"></i>
                  </p>
                  <h3>{testimonial.name}</h3>
                  <h4>{testimonial.role}</h4>
                  <div className="stars">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                </div>

                {/* Image */}
                <div className="col-lg-2 text-center" data-aos="fade-left">
                  <img
                    src={testimonial.img}
                    className="img-fluid testimonial-img rounded-circle"
                    alt={testimonial.name}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      border: "3px solid #fff",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                    }}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialHeader;
