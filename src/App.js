import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu when tab changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="hero-section">
            <div className="hero-background">
              <div className="gradient-orb orb-1"></div>
              <div className="gradient-orb orb-2"></div>
              <div className="gradient-orb orb-3"></div>
            </div>
            <div className="hero-content">
              <div className="hero-avatar">
                <div className="avatar-circle">
                  <span>RZ</span>
                </div>
                <div className="avatar-glow"></div>
              </div>
              <div className="hero-text">
                <h1 className="hero-title">
                  Hello, I'm <span className="gradient-text">Ryan Zhu</span>
                </h1>
                <div className="hero-description">
                  <p className="intro-text">
                    Hi, my name is Ryan Zhu, and I'm currently a student at Redmond High School, class of 2027.
                  </p>
                  <p className="passion-text">
                    I'm passionate about <strong>STEM</strong>, especially computer science, and I code in many languages including <span className="tech-highlight">C++</span>, <span className="tech-highlight">Java</span>, and <span className="tech-highlight">Python</span>.
                  </p>
                  <p className="achievements-text">
                    I'm actively involved in competitions like <strong>Science Olympiad</strong>, where I've placed at nationals, and <strong>VEX IQ</strong>, where my team earned second place at worlds. I also compete in <strong>USACO</strong> at the Gold division and other contests like <strong>ACSL</strong> and <strong>Teamscode</strong>.
                  </p>
                  <p className="hobbies-text">
                    Outside of academics, I enjoy playing soccer and solving complex problems.
                  </p>
                </div>
                <div className="hero-buttons">
                  <button 
                    onClick={() => setActiveTab("projects")}
                    className="btn-primary"
                  >
                    <span>View My Work</span>
                    <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => setActiveTab("contact")}
                    className="btn-secondary"
                  >
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "about":
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="section-title">About Me</h2>
              <div className="section-divider"></div>
            </div>
            
            <div className="about-container">
              <div className="about-card main-card">
                <p className="about-description">
                  Hi, I'm a high school junior with a passion for coding and technology. I'm proficient in C++, Java, and Python, and I enjoy working on web development projects as well. I've completed two internships and participated in several computer science summer programs, which have helped me grow my skills and experience.

                  In my free time, I spend a lot of hours doing competitive programming and building cool projects that challenge me to learn and create. When I'm not coding, I love playing soccer to stay active and have fun.
                </p>
              </div>
              
              <div className="about-card skills-card">
                <h3 className="card-title">
                  <span className="card-icon">🚀</span>
                  Skills & Technologies
                </h3>
                <div className="skills-grid">
                  {["C++", "Java", "Python", "React", "JavaScript", "HTML & CSS", "Git & GitHub", "Algorithms", "Data Structures", "ML Algorithms", "ML Tools", "Web Dev", "P5.js", "Unity", "Game Dev"].map((skill) => (
                    <div key={skill} className="skill-tag">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="about-card education-card">
                <h3 className="card-title">
                  <span className="card-icon">🎓</span>
                  Education Journey
                </h3>
                <div className="education-timeline">
                  <div className="timeline-item current">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="school-icon">RHS</div>
                      <div className="school-details">
                        <h4 className="school-name">Redmond High School</h4>
                        <p className="school-year">Class of 2027</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="school-icon">TMS</div>
                      <div className="school-details">
                        <h4 className="school-name">Timberline Middle School</h4>
                      </div>
                    </div>
                  </div>
                  
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="school-icon">BCA</div>
                      <div className="school-details">
                        <h4 className="school-name">Bellevue Children's Academy</h4>
                      </div>
                    </div>
                  </div>
                  
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="school-icon">A</div>
                      <div className="school-details">
                        <h4 className="school-name">Alcott Elementary School</h4>
                      </div>
                    </div>
                  </div>
                  
                  <div className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <div className="school-icon">EB</div>
                      <div className="school-details">
                        <h4 className="school-name">Ella Baker Elementary School</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "projects":
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="section-title">Featured Projects</h2>
              <div className="section-divider"></div>
              <p className="section-subtitle">Explore my latest work and creative solutions</p>
            </div>
            
            <div className="projects-grid">
              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 3V21L21 12L3 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M21 3L3 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="project-links">
                    <a 
                      href="https://github.com/JLA30000/Linear_Regression" 
                      className="project-button-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>View Project</span>
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">Linear Regression Model</h3>
                  <p className="project-description">
                    Implemented a simple linear regression model from scratch using PyTorch's automatic differentiation and gradient descent. Visualized the mean squared error loss curve with NumPy and Matplotlib, and compared the learned slope with the analytical closed-form solution.
                  </p>
                  <div className="project-tags">
                    <span className="project-tag pytorch">PyTorch</span>
                    <span className="project-tag ml">Machine Learning</span>
                    <span className="project-tag data">Data Science</span>
                  </div>
                </div>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">
                    <span>🔐</span>
                  </div>
                  <div className="project-links">
                    <a 
                      href="https://github.com/JLA30000/Secure_Profile_Image_Generator" 
                      className="project-button-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>View Project</span>
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">Secure Profile Image Generator</h3>
                  <p className="project-description">
                    Built a profile image generator system for a startup company. Features SHA-256 encryption with salt-based security, generating 40,000+ unique profile images with user initials and background patterns.
                  </p>
                  <div className="project-tags">
                    <span className="project-tag python">Python</span>
                    <span className="project-tag security">Cybersecurity</span>
                    <span className="project-tag api">FastAPI</span>
                  </div>
                </div>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <div className="project-icon">
                    <span>🛒</span>
                  </div>
                  <div className="project-links">
                    <a 
                      href="https://github.com/JLA30000/Shopping_Website" 
                      className="project-button-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>View Project</span>
                    </a>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">E-Commerce Shopping Website</h3>
                  <p className="project-description">
                    A fully functional e-commerce website built with React featuring user authentication, dynamic shopping cart, search functionality, and product browsing with a clean, modern interface.
                  </p>
                  <div className="project-tags">
                    <span className="project-tag react">React</span>
                    <span className="project-tag design">Web Design</span>
                    <span className="project-tag js">JavaScript</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "resume":
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="section-title">Resume</h2>
              <div className="section-divider"></div>
            </div>
            
            <div className="resume-container">
              <div className="resume-card">
                <div className="resume-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6C4.89 2 4 2.89 4 4V20C4 21.11 4.89 22 6 22H18C19.11 22 20 21.11 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="resume-content">
                  <h3 className="resume-title">Download My Resume</h3>
                  <p className="resume-subtitle">Get a comprehensive overview of my experience, skills, and educational background.</p>
                  <div className="resume-actions">
                    <a 
                      href="./Ryan_Zhu_-_Technology_and_Entrepreneurship (3).pdf" 
                      download="Ryan_Zhu_Resume.pdf"
                      className="download-btn"
                    >
                      <svg className="download-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Download PDF
                    </a>
                    <p className="last-updated">Last updated: August 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "contact":
        return (
          <div className="content-section">
            <div className="section-header">
              <h2 className="section-title">Get In Touch</h2>
              <div className="section-divider"></div>
              <p className="section-subtitle">Let's connect!</p>
            </div>
            
            <div className="contact-container">
              <div className="contact-cards">
                <div className="contact-card">
                  <div className="contact-icon email">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="contact-content">
                    <h3>Email</h3>
                    <a href="mailto:zhuhanyun@gmail.com">zhuhanyun@gmail.com</a>
                  </div>
                </div>
                
                <div className="contact-card">
                  <div className="contact-icon phone">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1469 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.2165 3.36162C2.30513 3.09849 2.44756 2.85669 2.63421 2.65162C2.82086 2.44655 3.0488 2.28271 3.30224 2.17052C3.55568 2.05833 3.82957 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06455 2.16708 8.43442 2.48353C8.80429 2.79999 9.04344 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.8939 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="contact-content">
                    <h3>Phone</h3>
                    <a href="tel:425-588-6368">(425) 588-6368</a>
                  </div>
                </div>
              </div>
              
              <div className="social-section">
                <h3 className="social-title">Connect With Me</h3>
                <div className="social-links">
                  <a href="https://www.instagram.com/ryanzhu44/s" className="social-link instagram" target="_blank" rel="noopener noreferrer">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/in/ryan-zhu-66b68730b" className="social-link linkedin" target="_blank" rel="noopener noreferrer">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.16h.05c.53-1.01 1.83-2.08 3.77-2.08 4.03 0 4.78 2.65 4.78 6.09V24h-4v-7.75c0-1.85-.03-4.23-2.58-4.23-2.59 0-2.99 2.02-2.99 4.09V24h-4V8z"/>
                    </svg>
                  </a>
                  <a href="https://github.com/JLA30000" className="social-link github" target="_blank" rel="noopener noreferrer">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">Ryan Zhu</span>
            <span className="logo-dot"></span>
          </div>
          <div className="nav-buttons">
            {["home", "about", "projects", "resume", "contact"].map((tab) => (
              <button
                key={tab}
                className={`nav-button ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          
          {/* Mobile menu button */}
          <div className="mobile-menu-toggle">
            <button 
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`}>
          {["home", "about", "projects", "resume", "contact"].map((tab) => (
            <button
              key={tab}
              className={`mobile-nav-button ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}