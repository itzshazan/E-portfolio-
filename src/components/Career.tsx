import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Software Engineer Intern</h4>
                <h5>Zobique Pvt. Ltd.</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Working as an AI Software Engineer Intern, building intelligent web
              applications and LLM-powered backend workflows in a production
              environment.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE</h4>
                <h5>Manav Rachna University, Faridabad</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Computer Science & Engineering at MRU,
              with a focus on AI, full-stack development, and machine learning
              systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Secondary Education</h4>
                <h5>12th Standard</h5>
              </div>
              <h3>Completed</h3>
            </div>
            <p>
              Completed my 12th standard with a focus on Science, laying the
              groundwork for a career in engineering and technology.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary Education</h4>
                <h5>10th Standard</h5>
              </div>
              <h3>Foundation</h3>
            </div>
            <p>
              Completed my 10th standard, building a strong academic foundation
              that sparked my interest in computers and technology.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
