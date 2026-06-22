import "./styles/Career.css";
import { portfolioData } from "../data/portfolioData";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          {portfolioData.experience.map((job) => (
            <div key={job.id}>
              <div className="career-timeline">
                <div className="career-dot"></div>
              </div>
              <div className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{job.title}</h4>
                    <h5>{job.company}</h5>
                  </div>
                  <h3>{job.duration}</h3>
                </div>
                <p>{job.description}</p>
                {job.achievements && (
                  <ul className="achievements">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>• {achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
