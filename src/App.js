import React, { useState, useEffect, useLayoutEffect } from "react";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);

useLayoutEffect(() => {
  setMobileMenuOpen(false);
  setIsLoaded(true);
  if (activeTab === "home") {
    setHeroVisible(true);
  }
  requestAnimationFrame(() => {
    const scrollingElement = document.scrollingElement || document.documentElement;
    scrollingElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  });
}, [activeTab]);

useEffect(() => {
  // Close mobile menu when clicking outside
  const handleClickOutside = (event) => {
    if (mobileMenuOpen && !event.target.closest('.navbar')) {
      setMobileMenuOpen(false);
    }
  };
  
  document.addEventListener('click', handleClickOutside);
  return () => document.removeEventListener('click', handleClickOutside);
}, [mobileMenuOpen]);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="home-section">
            <div className="container">
              <div className="content-wrapper">
                <div className="left-panel">
                  <div className="profile-section">
                    <div className="avatar-container">
                      <div className="avatar-border">
                        <div className="avatar-circle">
                          <span>RZ</span>
                        </div>
                      </div>
                      <div className="avatar-badge">
                        <span>Student • Developer • Researcher</span>
                      </div>
                    </div>
                    
                    <div className="quick-info">
                      <div className="info-item">
                        <div className="info-icon">🎓</div>
                        <div className="info-content">
                          <h4>Education</h4>
                          <p>Redmond High School '27</p>
                        </div>
                      </div>
                      <div className="info-item">
                        <div className="info-icon">📍</div>
                        <div className="info-content">
                          <h4>Location</h4>
                          <p>Redmond, WA</p>
                        </div>
                      </div>
                      <div className="info-item">
                        <div className="info-icon">💼</div>
                        <div className="info-content">
                          <h4>Status</h4>
                          <p>Available for Opportunities</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="right-panel">
                  {heroVisible && (
                    <div className="hero-media">
                      <img
                        src="/ai-hero.png"
                        alt="AI-inspired portrait"
                        className="hero-image"
                        loading="lazy"
                        onError={() => setHeroVisible(false)}
                      />
                    </div>
                  )}
                  <div className="home-intro">
                    <div className="welcome-section">
                      <div className="tagline">
                        <span>Student & Developer</span>
                      </div>
                      <h1 className="main-title">
                        Hello, I'm <span className="highlight">Ryan Zhu</span>
                      </h1>
                      <p className="intro-lead">
                        Passionate about technology, innovation, and solving complex problems through code.
                      </p>
                    </div>

                    <div className="cta-section">
                      <button 
                        onClick={() => setActiveTab("projects")}
                        className="btn-primary"
                      >
                        <span>View My Projects</span>
                        <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button 
                        onClick={() => setActiveTab("contact")}
                        className="btn-outline"
                      >
                        Get In Touch
                      </button>
                    </div>
                  </div>
                  
                  <div className="content-sections">
                    <section className="content-card">
                      <div className="card-header">
                        <div className="card-icon">🎯</div>
                        <h3>About Me</h3>
                      </div>
                      <div className="card-body">
                        <p>
                          Hi, I'm a high school student passionate about computer science and technology. 
                          I'm proficient in multiple programming languages and enjoy building projects that 
                          solve real-world problems.
                        </p>
                        <div className="highlight-points">
                          <div className="point">
                            <span className="point-icon">✓</span>
                            <span>7+ years coding experience</span>
                          </div>
                          <div className="point">
                            <span className="point-icon">✓</span>
                            <span>Independent Research Projects</span>
                          </div>
                          <div className="point">
                            <span className="point-icon">✓</span>
                            <span>Multiple competition awards</span>
                          </div>
                          <div className="point">
                            <span className="point-icon">✓</span>
                            <span>Multiple completed internships</span>
                          </div>
                        </div>
                      </div>
                    </section>
                    
                    <section className="content-card">
                      <div className="card-header">
                        <div className="card-icon">💻</div>
                        <h3>Technical Skills</h3>
                      </div>
                      <div className="card-body">
                        <div className="skill-categories">
                          <div className="skill-category">
                            <h4>Languages</h4>
                            <div className="skill-tags">
                              <span className="skill-tag primary">C++</span>
                              <span className="skill-tag primary">Java</span>
                              <span className="skill-tag primary">Python</span>
                              <span className="skill-tag">JavaScript</span>
                            </div>
                          </div>
                          <div className="skill-category">
                            <h4>Technologies</h4>
                            <div className="skill-tags">
                              <span className="skill-tag">React</span>
                              <span className="skill-tag">HTML/CSS</span>
                              <span className="skill-tag">Git</span>
                              <span className="skill-tag">PyTorch</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                    
                    <section className="content-card">
                      <div className="card-header">
                        <div className="card-icon">🏆</div>
                        <h3>Achievements</h3>
                      </div>
                      <div className="card-body">
                        <div className="achievement-list">
                          <div className="achievement">
                            <div className="achievement-icon">🥈</div>
                            <div className="achievement-content">
                              <h4>VEX IQ Worlds</h4>
                              <p>2nd Place at World Championships</p>
                            </div>
                          </div>
                          <div className="achievement">
                            <div className="achievement-icon">⭐</div>
                            <div className="achievement-content">
                              <h4>Science Olympiad</h4>
                              <p>National Level Placement</p>
                            </div>
                          </div>
                          <div className="achievement">
                            <div className="achievement-icon">🥇</div>
                            <div className="achievement-content">
                              <h4>USACO</h4>
                              <p>Gold Division Competitor</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "about":
        return (
          <div className="about-section">
            <div className="container">
              <div className="section-intro single">
                <div className="page-header">
                  <h1 className="page-title">About Me</h1>
                  <p className="page-subtitle">Learn more about my journey, skills, and experience</p>
                </div>
              </div>
              
              <div className="content-wrapper">
                <div className="about-main">
                  <div className="content-card large">
                    <div className="card-header">
                      <div className="card-icon">📖</div>
                      <h3>My Story</h3>
                    </div>
                    <div className="card-body">
                      <div className="story-section">
                        <p>
                          Hi, I'm Ryan Zhu, a high school junior at Redmond High School (Class of 2027) with a deep passion 
                          for computer science and technology. My journey in STEM began at an early age, fueled by curiosity 
                          and a desire to understand how things work.
                        </p>
                        <p>
                          I'm proficient in C++, Java, and Python, and I enjoy working on web development projects as well. 
                          I've completed two internships and participated in several computer science summer programs, which 
                          have helped me grow my skills and gain valuable real-world experience.
                        </p>
                        <img
                          src="/images/about-studio.jpg"
                          alt="Workspace with modern hardware"
                          className="inline-image wide"
                          loading="lazy"
                          onError={(event) => { event.currentTarget.style.display = 'none'; }}
                        />
                        <p>
                          In my free time, I spend countless hours doing competitive programming and building cool projects 
                          that challenge me to learn and create. When I'm not coding, I love playing soccer to stay active 
                          and maintain a healthy balance.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="skills-grid">
                    <div className="content-card">
                      <div className="card-header">
                        <div className="card-icon">🚀</div>
                        <h3>Technical Skills</h3>
                      </div>
                      <div className="card-body">
                        <div className="skills-category">
                          <h4>Programming Languages</h4>
                          <div className="skill-items">
                            {["C++", "Java", "Python", "JavaScript", "HTML/CSS", "SQL"].map((skill) => (
                              <div key={skill} className="skill-item">
                                <span className="skill-name">{skill}</span>
                                <div className="skill-bar">
                                  <div className="skill-level" style={{width: `${Math.random() * 30 + 70}%`}}></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="skills-category">
                          <h4>Frameworks & Tools</h4>
                          <div className="skill-items">
                            {["React", "Git", "PyTorch", "FastAPI", "Unity", "VS Code"].map((skill) => (
                              <div key={skill} className="skill-item">
                                <span className="skill-name">{skill}</span>
                                <div className="skill-bar">
                                  <div className="skill-level" style={{width: `${Math.random() * 30 + 60}%`}}></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="content-card">
                      <div className="card-header">
                        <div className="card-icon">🎓</div>
                        <h3>Education</h3>
                      </div>
                      <div className="card-body">
                        <div className="education-timeline">
                          <div className="timeline-item current">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                              <div className="school-header">
                                <div className="school-icon">RHS</div>
                                <div className="school-info">
                                  <h4>Redmond High School</h4>
                                  <p className="school-period">2023 - 2027 (Expected)</p>
                                </div>
                              </div>
                              <div className="school-details">
                                <p>High School Diploma • GPA: 4.0/4.0</p>
                                <ul className="school-activities">
                                  <li>TSA Club</li>
                                  <li>Computer Science Club</li>
                                  <li>Soccer Team</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                          
                          <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                              <div className="school-header">
                                <div className="school-icon">TMS</div>
                                <div className="school-info">
                                  <h4>Timberline Middle School</h4>
                                  <p className="school-period">2020 - 2023</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                              <div className="school-header">
                                <div className="school-icon">BCA</div>
                                <div className="school-info">
                                  <h4>Bellevue Children's Academy</h4>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="sidebar">
                  <div className="content-card">
                    <div className="card-header">
                      <div className="card-icon">🏆</div>
                      <h3>Competitions</h3>
                    </div>
                    <div className="card-body">
                      <div className="competition-list">
                        <div className="competition">
                          <div className="competition-badge gold">G</div>
                          <div className="competition-details">
                            <h4>USACO</h4>
                            <p>Gold Division</p>
                          </div>
                        </div>
                        <div className="competition">
                          <div className="competition-badge silver">🥈</div>
                          <div className="competition-details">
                            <h4>VEX IQ Worlds</h4>
                            <p>2nd in World Championship</p>
                            <p>1st Place Division</p>
                            <p>Innovate Award</p>
                          </div>
                        </div>
                        <div className="competition">
                          <div className="competition-badge">🏅</div>
                          <div className="competition-details">
                            <h4>Science Olympiad</h4>
                            <p><strong>Nationals</strong></p>
                            <p>Solar Power 3rd Place</p>
                            <p>Codebusters 10th Place</p>
                          </div>
                        </div>
                        <div className="competition">
                          <div className="competition-badge">🥈</div>
                          <div className="competition-details">
                            <h4>ACSL</h4>
                            <p>Silver Medal</p>
                          </div>
                        </div>
                        <div className="competition">
                          <div className="competition-badge">🥈</div>
                          <div className="competition-details">
                            <h4>Berkeley CALICO</h4>
                            <p>Silver Medal</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="content-card">
                    <div className="card-header">
                      <div className="card-icon">🌟</div>
                      <h3>Interests</h3>
                    </div>
                    <div className="card-body">
                      <div className="interests-grid">
                        <div className="interest-item">
                          <div className="interest-icon">⚽</div>
                          <span>Soccer</span>
                        </div>
                        <div className="interest-item">
                          <div className="interest-icon">🧩</div>
                          <span>Problem Solving</span>
                        </div>
                        <div className="interest-item">
                          <div className="interest-icon">🎮</div>
                          <span>Game Dev</span>
                        </div>
                        <div className="interest-item">
                          <div className="interest-icon">🤖</div>
                          <span>AI/ML</span>
                        </div>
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
          <div className="projects-section">
            <div className="container">
              <div className="section-intro">
                <div className="page-header">
                  <h1 className="page-title">Projects</h1>
                  <p className="page-subtitle">Explore my latest work and technical solutions</p>
                </div>
                <div className="section-intro-visual">
                    <img
                      src="/images/projects-showcase.jpg"
                      alt="Project dashboard preview"
                      className="section-hero-image"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.parentElement) {
                          event.currentTarget.parentElement.style.display = 'none';
                        }
                        if (event.currentTarget.closest('.section-intro')) {
                          event.currentTarget.closest('.section-intro').classList.add('single');
                        }
                      }}
                    />
                </div>
              </div>
              
              <div className="project-card featured">
                  <div className="project-header">
                    <div className="project-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        
                        <path d="M12 5C8 5 5 8.5 5 12C5 15.5 8 19 12 19C16 19 19 15.5 19 12C19 8.5 16 5 12 5Z" 
                              stroke="currentColor" strokeWidth="1.8" fill="none"/>
                      
                        <circle cx="9" cy="10" r="1.2" fill="#10B981"/>
                        <circle cx="9" cy="14" r="1.2" fill="#EF4444"/>
                      
                        <path d="M14 10L16 8M14 14L16 16M15 12H18" 
                              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div className="project-links">
                      <a 
                        href="https://github.com/JLA30000/CKD_Classification" 
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View CKD Classification Machine Learning project"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">Chronic Kidney Disease Classification Models</h3>
                    <p className="project-description">
                      Implement Linear Regression, Random Forest, and XGBoost models for chronic kidney disease classification. The models were trained and tested using the UCI dataset. XGBoost and Random Forest both achieved near perfect accuracy while linear regression achieved over 98% accuracy.
                    </p>
                    <div className="project-tags">
                      <span className="project-tag red">Tree Algorithms</span>
                      <span className="project-tag green">Machine Learning</span>
                      <span className="project-tag blue">Healthcare Analytics</span>
                    </div>
                  </div>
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
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Linear Regression project"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">Linear Regression Model</h3>
                    <p className="project-description">
                      Implemented a simple linear regression model from scratch using PyTorch's automatic differentiation and gradient descent. Visualized the mean squared error loss curve with NumPy and Matplotlib.
                    </p>
                    <div className="project-tags">
                      <span className="project-tag red">PyTorch</span>
                      <span className="project-tag green">Machine Learning</span>
                      <span className="project-tag blue">Data Science</span>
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
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View Secure Profile Image Generator"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">Secure Profile Image Generator</h3>
                    <p className="project-description">
                      Built a profile image generator system for a startup company. Features SHA-256 encryption with salt-based security, generating 40,000+ unique profile images with user initials and background patterns.
                    </p>
                    <div className="project-tags">
                      <span className="project-tag blue">Python</span>
                      <span className="project-tag red">Cybersecurity</span>
                      <span className="project-tag green">FastAPI</span>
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
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View E-Commerce Website"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">E-Commerce Shopping Website</h3>
                    <p className="project-description">
                      A fully functional e-commerce website built with React featuring user authentication, dynamic shopping cart, search functionality, and product browsing with a clean, modern interface.
                    </p>
                    <div className="project-tags">
                      <span className="project-tag blue">React</span>
                      <span className="project-tag green">Web Design</span>
                      <span className="project-tag red">JavaScript</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
        case "research":
          return (
            <div className="research-section">
              <div className="container">
                <div className="section-intro">
                  <div className="page-header">
                    <h1 className="page-title">Research</h1>
                    <p className="page-subtitle">My academic research and publications</p>
                  </div>
                  <div className="section-intro-visual">
                    <img
                      src="/images/research-visual.jpg"
                      alt="Abstract data visualization"
                      className="section-hero-image"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.parentElement) {
                          event.currentTarget.parentElement.style.display = 'none';
                        }
                        if (event.currentTarget.closest('.section-intro')) {
                          event.currentTarget.closest('.section-intro').classList.add('single');
                        }
                      }}
                    />
                  </div>
                </div>
                
                <div className="research-content">
                  <div className="content-card large">
                    <div className="card-header">
                      <div className="card-icon">🔬</div>
                      <h3>Research Interests</h3>
                    </div>
                    <div className="card-body">
                      <div className="research-interests">
                        <div className="interest-category">
                          <h4>Machine Learning</h4>
                          <p>Exploring applications of neural networks and deep learning algorithms</p>
                        </div>
                        <div className="interest-category">
                          <h4>Cybersecurity</h4>
                          <p>Investigate digital vulnerabities and design creative defense mechanisms to protect systems</p>
                        </div>
                        <div className="interest-category">
                          <h4>Data Science</h4>
                          <p>Statistical analysis and predictive modeling</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="research-content">
                    <div className="research-grid">
                      {/* Current Research Card */}
                      <div className="content-card">
                        <div className="card-header">
                          <div className="card-icon">📚</div>
                          <h3>Current Research</h3>
                        </div>
                        <div className="card-body">
                          <div className="publication-list">
                            <div className="publication">
                              <h4>Chronic Kidney Disease Prediction Model and Stage Classification</h4>
                              <p>
                                Working with various different machine learning models including Linear Regression and XGBoost to predict future emergance of CKD and current CKD stage.
                                This research focuses on using machine learning techniques to further our understanding of CKD.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Previous Research Card */}
                      <div className="content-card">
                        <div className="card-header">
                          <div className="card-icon">🔬</div>
                          <h3>Previous Research</h3>
                        </div>
                        <div className="card-body">
                          <div className="publication-list">
                            <div className="publication">
                              <h4>Multiclass Disease Classification using Deep Neural Networks and Autoencoders</h4>
                              <p className="publication-meta">Computational Biology Research • 2025</p>
                              <p>
                                Developing predictive models for disease detection using machine learning algorithms. 
                                This research focuses on improving diagnostic accuracy through data-driven approaches.
                              </p>
                              <a 
                                href="/Disease_Prediction_Research_Project (10).pdf" 
                                className="btn-primary small"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ marginTop: '1rem', display: 'inline-block' }}
                              >
                                <svg className="download-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                View Research Paper (PDF)
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );

        case "blog":
          return (
            <div className="blog-section">
              <div className="container">
                <div className="section-intro">
                  <div className="page-header">
                    <h1 className="page-title">Blog</h1>
                    <p className="page-subtitle">Thoughts, tutorials, and updates</p>
                  </div>
                  <div className="section-intro-visual">
                    <img
                      src="/images/blog-abstract.jpg"
                      alt="Abstract blog visualization"
                      className="section-hero-image compact"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.parentElement) {
                          event.currentTarget.parentElement.style.display = 'none';
                        }
                        if (event.currentTarget.closest('.section-intro')) {
                          event.currentTarget.closest('.section-intro').classList.add('single');
                        }
                      }}
                    />
                  </div>
                </div>
                
                <div className="blog-content">
                  <div className="content-card large">
                    <div className="card-header">
                      <div className="card-icon">✍️</div>
                      <h3>Latest Posts</h3>
                    </div>
                    <div className="card-body">
                      <div className="blog-posts">
                        <div className="blog-post">
                          <div className="post-header">
                            <h4>Getting Started with Machine Learning</h4>
                            <span className="post-date">March 2024</span>
                          </div>
                          <p>A beginner's guide to understanding machine learning concepts and building your first model.</p>
                          <div className="post-tags">
                            <span className="tag">ML</span>
                            <span className="tag">Beginner</span>
                          </div>
                        </div>
                        
                        <div className="blog-post">
                          <div className="post-header">
                            <h4>Competitive Programming Tips</h4>
                            <span className="post-date">February 2024</span>
                          </div>
                          <p>Strategies and techniques I've learned from participating in USACO and other coding competitions.</p>
                          <div className="post-tags">
                            <span className="tag">Competitive</span>
                            <span className="tag">C++</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="content-card">
                    <div className="card-header">
                      <div className="card-icon">📚</div>
                      <h3>Coming Soon</h3>
                    </div>
                    <div className="card-body">
                      <p>More blog posts about web development, project experiences, and technology insights coming regularly!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );

      case "resume":
        return (
          <div className="resume-section">
            <div className="container">
              <div className="section-intro">
                <div className="page-header">
                  <h1 className="page-title">Resume</h1>
                  <p className="page-subtitle">Download my comprehensive resume for detailed experience</p>
                </div>
                <div className="section-intro-visual">
                    <img
                      src="/images/resume-visual.jpg"
                      alt="Resume preview layout"
                      className="section-hero-image compact"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.parentElement) {
                          event.currentTarget.parentElement.style.display = 'none';
                        }
                        if (event.currentTarget.closest('.section-intro')) {
                          event.currentTarget.closest('.section-intro').classList.add('single');
                        }
                      }}
                    />
                </div>
              </div>
              
              <div className="resume-content">
                <div className="resume-card">
                  <div className="resume-details">
                    <p className="resume-summary">
                      High School Student specializing in Computer Science with experience in multiple programming languages, 
                      machine learning, and web development. Proven track record in competitive programming and project development.
                    </p>
                    
                    <div className="resume-sections">
                      <div className="resume-block">
                        <h4>Education</h4>
                        <ul>
                          <li><strong>Redmond High School</strong> (2023-2027) - GPA: 4.0/4.0</li>
                          <li><strong>Relevant Coursework</strong>: AP Computer Science A, AP Computer Science Principles, AP Calculus AB & BC, AP Physics C Mechanics, AP Physics C Electricty and Magnetism, AP Chemistry, AP Statistics, AP Physics 1, AP Physics 2, AP Precalculus, AP English Language, AP US History, AP World History</li>
                          <li><strong>SAT Score</strong> (2025) - 1560 (760 English/800 Math)</li>
                        </ul>
                      </div>
                      
                      <div className="resume-block">
                        <h4>Computer Skills</h4>
                        <ul>
                          <li><strong>Programming:</strong> C++, Java, Python, JavaScript, HTML/CSS</li>
                          <li><strong>Frameworks:</strong> React, PyTorch, FastAPI</li>
                          <li><strong>Tools:</strong> Git, VS Code, Unity</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="resume-actions">
                      <a 
                        href="./Resume (4).pdf" 
                        download="Ryan_Zhu_Resume.pdf"
                        className="btn-primary large"
                      >
                        <svg className="download-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Download Resume (PDF)
                      </a>
                      <p className="last-updated">Last Updated: August 2025</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case "contact":
        return (
          <div className="contact-section">
            <div className="container">
              <div className="section-intro">
                <div className="page-header">
                  <h1 className="page-title">Get In Touch</h1>
                  <p className="page-subtitle">Let's connect and discuss opportunities</p>
                </div>
                <div className="section-intro-visual">
                    <img
                      src="/images/contact-abstract.jpg"
                      alt="Contact and collaboration visual"
                      className="section-hero-image compact"
                      loading="lazy"
                      onError={(event) => {
                        if (event.currentTarget.parentElement) {
                          event.currentTarget.parentElement.style.display = 'none';
                        }
                        if (event.currentTarget.closest('.section-intro')) {
                          event.currentTarget.closest('.section-intro').classList.add('single');
                        }
                      }}
                    />
                </div>
              </div>
              
              <div className="contact-content">
                <div className="contact-grid">
                  <div className="contact-info">
                    <div className="contact-card">
                      <div className="contact-icon email">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div className="contact-details">
                        <h3>Email</h3>
                        <a href="mailto:zhuhanyun@gmail.com">zhuhanyun@gmail.com</a>
                        <p>Primary contact method</p>
                      </div>
                    </div>
                    
                    <div className="contact-card">
                      <div className="contact-icon phone">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1469 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.2165 3.36162C2.30513 3.09849 2.44756 2.85669 2.63421 2.65162C2.82086 2.44655 3.0488 2.28271 3.30224 2.17052C3.55568 2.05833 3.82957 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06455 2.16708 8.43442 2.48353C8.80429 2.79999 9.04344 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.8939 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div className="contact-details">
                        <h3>Phone</h3>
                        <a href="tel:425-588-6368">(425) 588-6368</a>
                        <p>Available for calls</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="social-section">
                    <h3>Connect With Me</h3>
                    <p>Follow me on social media for updates and insights</p>
                    
                    <div className="social-links">
                      <a href="https://www.instagram.com/ryanzhu44/s" className="social-link instagram" target="_blank" rel="noopener noreferrer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                        Instagram
                      </a>
                      <a href="https://www.linkedin.com/in/ryan-zhu-66b68730b" className="social-link linkedin" target="_blank" rel="noopener noreferrer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.16h.05c.53-1.01 1.83-2.08 3.77-2.08 4.03 0 4.78 2.65 4.78 6.09V24h-4v-7.75c0-1.85-.03-4.23-2.58-4.23-2.59 0-2.99 2.02-2.99 4.09V24h-4V8z"/>
                        </svg>
                        LinkedIn
                      </a>
                      <a href="https://github.com/JLA30000" className="social-link github" target="_blank" rel="noopener noreferrer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </a>
                    </div>
                  </div>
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
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="nav-logo">
              <span className="logo-text">Ryan Zhu</span>
              <span className="logo-dot"></span>
            </div>
            <div className="nav-menu">
              {["home", "about", "projects", "research", "blog", "resume", "contact"].map((tab) => (
                <button
                  key={tab}
                  className={`nav-item ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
            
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
        </div>
        
        <div className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`}>
          {["home", "about", "projects", "research", "blog", "resume", "contact"].map((tab) => (
            <button
              key={tab}
              className={`mobile-nav-item ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content" key={activeTab}>
        {renderContent()}
      </main>
    </div>
  );
}
