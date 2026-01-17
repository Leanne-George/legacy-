import "./Portfolio.css";

const Portfolio = () => {
  return (
    <div className="portfolio-page">
      <div className="portfolio-content">
        <h1>Build Your Portfolio</h1>

        <p className="intro">
          Your portfolio and CV tell your story. They reflect not only your
          experience, but your intent, growth, and direction.
        </p>

        <p>
          A strong CV doesn’t need to be perfect — it needs to be clear,
          honest, and thoughtful. Focus on impact, learning, and the work
          you’re proud of.
        </p>

        <p>
          Use this space to upload your CV and prepare it for meaningful
          mentorship conversations.
        </p>

        <h2>Tips for a Strong CV</h2>

        <ul>
          <li>Keep your CV concise and easy to scan</li>
          <li>Highlight real impact, not just roles</li>
          <li>Include projects, hackathons, or personal work</li>
          <li>Tailor your CV to the direction you want to grow in</li>
          <li>Link your GitHub, LinkedIn, or portfolio</li>
        </ul>

        <h2>Upload Your CV</h2>

        <input type="file" accept=".pdf" />
      </div>
    </div>
  );
};

export default Portfolio;
