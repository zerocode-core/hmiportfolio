import React, { useState, useEffect } from 'react';
import Loader from './components/Loader/Loader';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [removeDOM, setRemoveDOM] = useState(false);
  const [page, setPage] = useState('home'); // States: 'home', 'projects', 'about', 'contact'

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    const removeTimer = setTimeout(() => {
      setRemoveDOM(true);
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <div className="App">
      <div className="noise-overlay"></div>
      <div className="scroll-progress"></div>

      {!removeDOM && <Loader finished={!loading} />}

      <main className={`content ${!loading ? 'show' : ''}`}>
        
        <nav className="navbar">
          <div className="logo" onClick={() => setPage('home')}>DEV.PORTFOLIO</div>
          <div className="nav-links">
            <span className={page === 'projects' ? 'active' : ''} onClick={() => setPage('projects')}>Work</span>
            <span className={page === 'about' ? 'active' : ''} onClick={() => setPage('about')}>About</span>
            <span className={page === 'contact' ? 'active' : ''} onClick={() => setPage('contact')}>Contact</span>
          </div>
        </nav>

        <div className="page-container">
          
          {/* HOME PAGE */}
          {page === 'home' && (
            <section className="hero page-enter">
              <h1>
                Designing <br />
                <span className="gradient-text">Digital Futures</span>
              </h1>
              <p>I'm a Full-stack Developer specializing in building pixel-perfect, high-performance web applications.</p>
              
              <div className="magnetic-wrap" onClick={() => setPage('projects')}>
                <button className="magnetic-btn">
                  <span className="btn-text">VIEW WORK</span>
                </button>
              </div>
            </section>
          )}

          {/* PROJECTS PAGE */}
          {page === 'projects' && (
            <section className="project-section page-enter">
              <h2 className="section-title">Selected Works</h2>
              <div className="bento-grid">
                <div className="bento-item" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/project1.jpg'})` }}>
                  <div className="project-info">
                    <h3>AI Dashboard</h3>
                    <p>RE-01 / 2026</p>
                  </div>
                </div>
                <div className="bento-item" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/project2.jpg'})` }}>
                  <div className="project-info">
                    <h3>Fintech App</h3>
                    <p>UX-02 / 2026</p>
                  </div>
                </div>
                <div className="bento-item" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/project3.jpg'})` }}>
                  <div className="project-info">
                    <h3>E-commerce</h3>
                    <p>UX-03 / 2026</p>
                  </div>
                </div>
                <div className="bento-item" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/project4.jpg'})` }}>
                  <div className="project-info">
                    <h3>Social App</h3>
                    <p>UX-04 / 2026</p>
                  </div>
                </div>
              </div>
            </section>
          )}

{page === 'about' && (
  <section className="about-page page-enter">
    <div className="about-grid">
      <div className="about-bio">
        {/* New Status Indicator */}
        <div className="status-indicator">
          <div className="pulse-dot"></div>
          AVAILABLE FOR NEW PROJECTS
        </div>

        <h2 className="section-title">The Story</h2>
        <p className="bio-text">
          I bridge the gap between <span className="gradient-text">Design</span> and <span className="gradient-text">Engineering</span>. 
          I don't just write code; I build digital experiences that move.
        </p>
        <p className="bio-text secondary">
          Based in the digital space, I specialize in React ecosystems and 
          cinematic CSS. I believe every interaction should be an experience.
        </p>

        {/* New Resume Link */}
        <button className="resume-btn" onClick={() => window.open('/resume.pdf', '_blank')}>
          DOWNLOAD RESUME (PDF)
        </button>
      </div>

      <div className="about-stats">
        <div className="stat-card">
          <span>01 / CORE</span>
          <h3>React & Next.js</h3>
        </div>
        <div className="stat-card">
          <span>02 / STYLE</span>
          <h3>Pure CSS & Motion</h3>
        </div>
        <div className="stat-card">
          <span>03 / TECH</span>
          <h3>Node.js & GraphQL</h3>
        </div>
      </div>
    </div>
  </section>
)}

{page === 'contact' && (
  <section className="contact-page page-enter">
    <div className="contact-container">
      <div className="contact-header">
        <h2 className="section-title">Get in touch</h2>
        <p>Have a project in mind? Let's build something legendary.</p>
      </div>

      <form className="fancy-form" onSubmit={(e) => e.preventDefault()}>
        <div className="input-group">
          <input type="text" required placeholder=" " />
          <label>Full Name</label>
        </div>

        <div className="input-group">
          <input type="email" required placeholder=" " />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <textarea required placeholder=" " rows="4"></textarea>
          <label>Your Message</label>
        </div>

        <button type="submit" className="submit-btn">
          <span>SEND MESSAGE</span>
          <div className="btn-glow"></div>
        </button>
      </form>
    </div>

    <div className="huge-contact-link">
      <a href="mailto:hello@example.com" className="huge-email">
        HELLO@<span className="gradient-text">HMI.DEV</span>
      </a>
    </div>

    <footer className="footer">
      <div className="footer-line"></div>
      <div className="footer-content">
        <p>© 2026 DESIGNED & CODED BY HMI</p>
        <p>AVAILABLE FOR FREELANCE</p>
      </div>
    </footer>
  </section>
)}
        </div>
      </main>
    </div>
  );
}

export default App;