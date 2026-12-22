
import React from "react";

function Contact() {
  return (
    <section className="section">
      <h1>Contact Me</h1>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message" />

        <button type="submit">Send Message</button>
      </form>

      <div className="social-links">
        <a
          href="https://www.linkedin.com/in/a-niharika-8a9578382/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn Profile
        </a>

        <a
          href="https://github.com/niharikaam333-maker"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Profile
        </a>
      </div>

    </section>
  );
}

export default Contact;
