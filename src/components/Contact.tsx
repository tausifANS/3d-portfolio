import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href={`https://www.linkedin.com/in/${portfolioData.socialLinks.linkedin.split("/").pop()}`}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — {portfolioData.personalInfo.name}
              </a>
            </p>
            <h4>Email</h4>
            <p>
              <a href={`mailto:${portfolioData.personalInfo.email}`}>
                {portfolioData.personalInfo.email}
              </a>
            </p>
            <h4>Education</h4>
            {portfolioData.education.map((edu, index) => (
              <p key={index}>
                {edu.degree}, {edu.institution} — {edu.year}
              </p>
            ))}
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={portfolioData.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/tausif-ansari-329953241/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href=""
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              YouTube <MdArrowOutward />
            </a>
            <a
              href=""
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Tausif Ansari</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
