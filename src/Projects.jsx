import React from "react";

function Projects() {
  return (
    <section className="section">
      <h1>My Projects</h1>

      <div className="cards">

        <div className="card">
          <h3>AI Interview Coach</h3>
          <p>
            AI-powered interview preparation and career practice platform.
          </p>
          <a
            href="https://github.com/niharikaam333-maker/AI-Interview-Coach"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View on GitHub</button>
          </a>
        </div>

        <div className="card">
          <h3>StudyFlow – AI Student Study Planner</h3>
          <p>
            Smart study planner to organize subjects, tasks, schedules,
            and study activities.
          </p>
          <a
            href="https://github.com/niharikaam333-maker"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View on GitHub</button>
          </a>
        </div>

        <div className="card">
          <h3>Career Pathway Illuminator</h3>
          <p>
            Career exploration platform to discover job opportunities
            and plan future career paths.
          </p>
          <a
            href="https://github.com/niharikaam333-maker"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View on GitHub</button>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;