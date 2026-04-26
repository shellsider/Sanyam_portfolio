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
                <h4>Social Media Specialist</h4>
                <h5>WEADDO, Gurugram</h5>
              </div>
              <h3>May 2025 – Present</h3>
            </div>
            <p>
              Managing and growing brand presence across platforms via strategic
              content planning, community engagement, and performance optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media Strategy Consultant</h4>
                <h5>DGB Training &amp; Consulting, Gurugram</h5>
              </div>
              <h3>Dec 2024 – Apr 2025</h3>
            </div>
            <p>
              Advised on strategy and platform optimization, aligning content
              with business objectives and driving visibility.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media &amp; Content Strategy Consultant</h4>
                <h5>Social Mongers, Gurugram</h5>
              </div>
              <h3>Oct 2024 – Feb 2025</h3>
            </div>
            <p>
              Conducted content audits, analyzed performance metrics, and
              identified trends to guide content planning.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media &amp; Project Head</h4>
                <h5>The Media Flair, Gurugram</h5>
              </div>
              <h3>Jun 2024 – Sep 2024</h3>
            </div>
            <p>
              Managed client social media presence, created interactive content,
              and aligned activities with marketing strategy.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media Manager</h4>
                <h5>Bazaar Affairs, Gurugram</h5>
              </div>
              <h3>Jun 2023 – Apr 2024</h3>
            </div>
            <p>
              Managed daily platform activities, supported campaigns, and
              grew community engagement.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Social Media Strategist (Remote)</h4>
                <h5>House of Diamonds, Dubai</h5>
              </div>
              <h3>Apr 2021 – Apr 2023</h3>
            </div>
            <p>
              Supported campaign planning and brand social media execution,
              contributing to creative content and product shoots.
            </p>
          </div>
          {/* older legacy corporate roles removed driven by user request */}

        </div>
      </div>
    </div>
  );
};

export default Career;
