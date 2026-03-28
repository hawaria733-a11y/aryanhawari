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
                <h4>Programming Journey</h4>
                <h5>Self-Taught Developer</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Started learning C, C++, Python, Java, JavaScript, HTML & CSS, and basic cybersecurity concepts. Built a strong foundation in programming logic and computer science fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mobile App Developer</h4>
                <h5>Google Play Store</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Developed and published Chat AI for DeepSeek R1 on Google Play. Gained experience in Android development, AI chatbot integration, app publishing, and UI design.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Cybersecurity Researcher</h4>
                <h5>Security Research</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Focused on bug bounty programs, ethical hacking methodologies, security research, and cybersecurity tools and frameworks. Learned to analyze vulnerabilities and improve system security.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Developer</h4>
                <h5>Maya AI Project</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Started development of Maya AI — Nepal's first advanced AI voice assistant with natural conversation, smart device control, AI-powered responses, screen reading, task automation, and online service integration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc Physics & AI Research</h4>
                <h5>Continuing Education</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Studying B.Sc in Physics while continuing AI research, machine learning development, cybersecurity exploration, Maya AI improvement, and future AI products and automation systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
