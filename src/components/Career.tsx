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
                <h4>School</h4>
                <h5>Vidyasagar Vidyapith</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed secondary education with a strong foundation in
              mathematics and science, sparking my early curiosity for
              technology and problem-solving.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>High school</h4>
                <h5>Nigamnagar N.S High School</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed higher secondary education in the science stream, sharpening my analytical skills and deepening my interest in programming and software.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>College</h4>
                <h5>Abacus Institute of Engineering  and Management</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Pursuing B.Tech while actively exploring frontend and backend development. Completed HTML, CSS, and JavaScript, and currently building modern web projects..
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
