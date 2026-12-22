
import React from "react";

function About() {
  return (
    <section className="about-section">

      <h1>About Me</h1>

      <p className="about-intro">
        Hello! I am a passionate B.Tech student interested in
        technology, Artificial Intelligence, web development
        and innovation. I enjoy learning new skills and
        building creative projects that solve real-world problems.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <h2>🎓 Education</h2>
          <p>B.Tech Student</p>
          <p>Learning technology and software development.</p>
        </div>

        <div className="about-card">
          <h2>💡 Interests</h2>
          <p>Artificial Intelligence</p>
          <p>Web Development & Innovation</p>
        </div>

        <div className="about-card">
          <h2>🚀 My Goal</h2>
          <p>To become a skilled professional</p>
          <p>and create innovative digital solutions.</p>
        </div>

      </div>

      <div className="about-journey">
        <h2>My Journey</h2>

        <p>
          I am continuously improving my technical and
          professional skills through projects, learning
          and practical experience. My goal is to combine
          creativity, technology and problem-solving to
          build meaningful applications.
        </p>
      </div>

    </section>
  );
}

export default About;
