import "./styles/About.css";
import { portfolioData } from "../data/portfolioData";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{portfolioData.about.title}</h3>
        <p className="para">
          {portfolioData.about.description}
        </p>
        <div className="about-highlights">
          {portfolioData.about.highlights.map((highlight, index) => (
            <div key={index} className="highlight-item">
              ✓ {highlight}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
