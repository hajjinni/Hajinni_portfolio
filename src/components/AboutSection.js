import SectionHeading from './SectionHeading';

function AboutSection() {
  return (
    <section className="content-card" id="about">
      <SectionHeading
        label="Discover My Journey"
        eyebrow="About Me."
        title="Software Engineer | Full Stack Developer"
        intro="Developer by passion, problem solver by mindset, building modern applications that make an impact."
      />
      <div className="about-grid">
        <div className="about-copy" data-reveal="about-copy">
          <p>
            Results-driven Full Stack Developer with 2+ years of experience building scalable, high-performance web applications using modern 
            JavaScript technologies. Specialized in React.js, Node.js, Express.js, MongoDB, Python, and AWS, with a strong focus on creating 
            user-centric digital experiences and efficient backend architectures. Experienced in developing secure RESTful APIs, 
            implementing JWT authentication, and optimizing database performance for responsive, production-ready applications. 
          </p>
          <p>
            Passionate about clean code, component-driven design, and delivering seamless frontend-backend integration. Adept at building 
            modern MERN stack applications with responsive UI/UX, cloud deployment workflows, and performance optimization. Known for 
            combining technical problem-solving with a strong understanding of usability, scalability, and maintainable software architecture.
          </p>
          <a
            className="text-link interactive-link"
            href="/Hajjinni_Shaik_Resume_FSD.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download CV
          </a>
        </div>
        {/* <div className="about-profile-shell" data-reveal="about-panel">
          <div className="about-portrait">
            <div className="portrait-frame">
              <img
                className="about-portrait-image"
                src="/Hajjinni_IMG_0991.jpg"
                alt="Hajjinni portrait"
              />
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default AboutSection;