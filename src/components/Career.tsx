import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> credentials
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>Shivalik College of Engineering</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology in Computer Science Engineering
              (Expected Graduation: 2027, CGPA: 7.59). Class XII: 82% | Class X:
              89%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Fundamentals of ML &amp; AI</h4>
                <h5>AWS Training and Certification</h5>
              </div>
              <h3>CERT</h3>
            </div>
            <p>
              Earned AWS Training and Certification in Fundamentals of Machine
              Learning and Artificial Intelligence, building core AI/ML
              knowledge.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack &amp; DSA</h4>
                <h5>Additional Learning</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Practicing Data Structures &amp; Algorithms in C++ (Arrays, Linked
              List, Stack, Queue, Recursion, Hashing, Trees) alongside Node.js,
              Express.js, MongoDB, REST APIs, Git, and GitHub.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
