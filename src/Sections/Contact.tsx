function Contact() {
  return (
    <div id="contact" className="contact">
      <h2>Say hello!</h2 >
      <p>
        Email is best. I would love to talk about front-end work, UX, or glazes!
      </p>
      <a href="mailto:hopeh2016@gmail.com" className="contact-email">hopeh2016@gmail.com</a>
      <nav className="contact-nav">
        <a
        href="https://www.linkedin.com/in/hope-horvath-50958b164/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <br />
      <a
        href="https://github.com/hopehorvath"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
      </nav>
    </div>
  );
}

export default Contact;
