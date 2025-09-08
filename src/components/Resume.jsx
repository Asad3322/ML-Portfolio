import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Resume.css"; // make sure this CSS file is updated

const Resume = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="resume" className="resume-section">
      {/* Header */}
      <div className="resume-header" data-aos="fade-up">
        <div className="container text-center">
          <h2 className="resume-title mb-3">Resume</h2>
          <p className="resume-subtitle mx-auto">
            My resume highlights my journey as a MERN Stack and Machine Learning
            developer, showcasing my technical expertise, problem-solving
            skills, and project experience. It reflects my ability to build
            scalable applications, work with modern technologies, and deliver
            solutions that create real impact. Explore my professional
            background to learn more about my skills, education, and
            accomplishments.
          </p>
        </div>
      </div>

      {/* Resume content: Two Columns */}
      <div
        className="container resume-item d-flex flex-wrap"
        data-aos="fade-up"
      >
        {/* Left Column: Professional Experience */}
        <div className="resume-column me-md-5">
          <h3 className="resume-section-heading">Professional Experience</h3>
          <ul>
            <li>
              <strong>Software Engineer - TechNova Solutions</strong> (2021 -
              Present)
              <ul>
                <li>
                  Developed responsive web applications using React and Node.js
                </li>
                <li>Optimized backend APIs to improve performance by 25%</li>
                <li>
                  Collaborated with small team to deliver projects on schedule
                </li>
              </ul>
            </li>
            <li>
              <strong>Junior Developer - CodeCraft Studio</strong> (2019 - 2021)
              <ul>
                <li>
                  Maintained and enhanced company websites and internal tools
                </li>
                <li>
                  Implemented new features using modern JavaScript frameworks
                </li>
                <li>Assisted in UI/UX design improvements and testing</li>
              </ul>
            </li>
            <li>
              <strong>Intern - ByteWorks</strong> (2018 - 2019)
              <ul>
                <li>Worked on automation scripts for internal processes</li>
                <li>
                  Participated in team meetings and contributed to planning
                </li>
                <li>Gained hands-on experience with databases and APIs</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Right Column: Education & Skills */}
        <div className="resume-column ms-md-5 mt-5 mt-md-0">
          {/* Education */}
          <h3 className="resume-section-heading">Education</h3>
          <div className="resume-content">
            <article className="education-item">
              <h4>Master of Computer Science</h4>
              <h5>2019 - 2021</h5>
              <p className="institution">
                <em>Stanford University, California</em>
              </p>
              <ul>
                <li>
                  Specialized in Artificial Intelligence and Machine Learning
                </li>
                <li>Graduated with honors, GPA: 3.9/4.0</li>
                <li>
                  Completed thesis on Deep Learning for Natural Language
                  Processing
                </li>
              </ul>
            </article>

            <article className="education-item">
              <h4>Bachelor of Computer Science</h4>
              <h5>2015 - 2019</h5>
              <p className="institution">
                <em>Massachusetts Institute of Technology</em>
              </p>
              <ul>
                <li>Focused on Software Engineering and Data Structures</li>
                <li>Member of Coding Club and Robotics Team</li>
                <li>Graduated with GPA: 3.8/4.0</li>
              </ul>
            </article>
          </div>

          {/* Professional Skills */}
          <h3 className="resume-section-heading mt-4">Professional Skills</h3>
          <div className="resume-content skills-animation">
            <div className="skill-item">
              <h4>Frontend Development</h4>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="95"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "95%" }}
                ></div>
              </div>
            </div>

            <div className="skill-item">
              <h4>Backend Development</h4>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="85"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "85%" }}
                ></div>
              </div>
            </div>

            <div className="skill-item">
              <h4>UI/UX Design</h4>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="90"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "90%" }}
                ></div>
              </div>
            </div>

            <div className="skill-item">
              <h4>Mern Stack </h4>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow="80"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  style={{ width: "80%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
