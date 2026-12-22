
import React from "react";

function Home() {
  return (
    <section className="home" id="home">
      <p className="welcome-text">WELCOME TO MY PORTFOLIO</p>

      <h1>
        Hi, I'm <span>Niharika</span>
      </h1>

      <h2>Aspiring Business & Technology Professional</h2>

      <p className="home-description">
        I'm a B.Tech student passionate about AI tools, web projects,
        innovation, and solving real-world problems through technology.
        I enjoy learning new skills and turning creative ideas into projects.
      </p>

      <div className="home-buttons">
        <a href="/projects" className="home-btn">
          View My Projects
        </a>

        <a
          href="https://github.com/niharikaam333-maker"
          target="_blank"
          rel="noopener noreferrer"
          className="home-btn secondary-btn"
        >
          Visit My GitHub
        </a>
      </div>

      <div className="home-skills">
        <span>React</span>
        <span>AI Tools</span>
        <span>Excel</span>
        <span>PowerPoint</span>
        <span>Innovation</span>
      </div>
    </section>
  );
}

export default Home;
