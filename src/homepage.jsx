import React, { useEffect, useRef, useState } from 'react';
import './style.css';
import { Link } from 'react-router-dom';

// ================= CHATBOT COMPONENT =================

const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! Welcome to Portfolio Builder AI. 👋 How can I help you today?'
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages]);

  const getBotResponse = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return 'Hello! Welcome to Portfolio Builder. What would you like to know?';
    }

    if (msg.includes('portfolio') || msg.includes('create')) {
      return 'You can create your professional portfolio by clicking the Build My Portfolio button. Add your name, skills, experience and projects.';
    }

    if (msg.includes('template')) {
      return 'We provide professional portfolio templates. Visit the Templates section to explore available designs.';
    }

    if (msg.includes('resume')) {
      return 'A professional resume highlights your skills, education, experience and projects. Our Resume Builder can help you organize your information.';
    }

    if (msg.includes('skill')) {
      return 'You can add technical skills like React, JavaScript, Python, HTML, CSS, Node.js, SQL and many more.';
    }

    if (msg.includes('project')) {
      return 'Projects are an important part of your portfolio. Add your project title, description, technologies and project links.';
    }

    if (msg.includes('contact') || msg.includes('support')) {
      return 'You can contact our support team through the Contact section of our website.';
    }

    if (msg.includes('dashboard')) {
      return 'Your dashboard helps you manage your portfolio. Click Dashboard in the navigation bar.';
    }

    if (msg.includes('thank')) {
      return 'You are welcome! Happy portfolio building. 🚀';
    }

    return 'I can help you with portfolio creation, templates, resume building, skills, projects and dashboard navigation. Please ask me something related to these topics.';
  };

  const handleSend = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = input.trim();

    setMessages(prev => [
      ...prev,
      {
        sender: 'user',
        text: userMessage
      }
    ]);

    setInput('');

    setTimeout(() => {
      const response = getBotResponse(userMessage);

      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: response
        }
      ]);
    }, 600);
  };

  const quickQuestions = [
    'How to create portfolio?',
    'Which skills should I add?',
    'How to add projects?'
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: '25px',
      right: '25px',
      zIndex: 2000
    }}>

      {/* CHATBOT WINDOW */}

      {isOpen && (

        <div style={{
          width: '360px',
          maxWidth: 'calc(100vw - 30px)',
          height: '500px',
          maxHeight: '70vh',
          background: '#080d14',
          border: '1px solid #38bdf8',
          borderRadius: '16px',
          boxShadow: '0 0 30px rgba(56,189,248,0.18)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          marginBottom: '15px'
        }}>

          {/* HEADER */}

          <div style={{
            padding: '18px',
            background: '#0f172a',
            borderBottom: '1px solid #1e293b',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>

            <div>
              <h3 style={{
                margin: 0,
                color: '#38bdf8',
                fontSize: '17px'
              }}>
                ✦ Portfolio AI
              </h3>

              <small style={{
                color: '#22c55e'
              }}>
                ● Assistant Online
              </small>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>

          </div>

          {/* MESSAGES */}

          <div style={{
            flex: 1,
            padding: '15px',
            overflowY: 'auto'
          }}>

            {messages.map((message, index) => (

              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent:
                    message.sender === 'user'
                      ? 'flex-end'
                      : 'flex-start',
                  marginBottom: '15px'
                }}
              >

                <div style={{
                  maxWidth: '85%',
                  padding: '12px',
                  borderRadius: '12px',
                  background:
                    message.sender === 'user'
                      ? '#0284c7'
                      : '#172033',
                  color: '#e5e7eb',
                  fontSize: '13px',
                  lineHeight: '1.6'
                }}>
                  {message.text}
                </div>

              </div>

            ))}

            <div ref={messagesEndRef} />

          </div>

          {/* QUICK QUESTIONS */}

          <div style={{
            padding: '8px 12px',
            display: 'flex',
            gap: '6px',
            flexWrap: 'wrap'
          }}>

            {quickQuestions.map((question, index) => (

              <button
                key={index}
                onClick={() => {
                  setInput(question);
                }}
                style={{
                  background: '#111827',
                  border: '1px solid #334155',
                  color: '#38bdf8',
                  borderRadius: '20px',
                  padding: '7px 10px',
                  fontSize: '10px',
                  cursor: 'pointer'
                }}
              >
                {question}
              </button>

            ))}

          </div>

          {/* INPUT */}

          <form
            onSubmit={handleSend}
            style={{
              padding: '12px',
              display: 'flex',
              gap: '8px',
              borderTop: '1px solid #1e293b'
            }}
          >

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: '12px',
                borderRadius: '8px',
                background: '#111827',
                border: '1px solid #334155',
                color: '#fff',
                outline: 'none'
              }}
            />

            <button
              type="submit"
              style={{
                background: '#38bdf8',
                color: '#020304',
                border: 'none',
                borderRadius: '8px',
                padding: '0 15px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              ➤
            </button>

          </form>

        </div>

      )}

      {/* FLOATING CHAT BUTTON */}

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '62px',
          height: '62px',
          borderRadius: '50%',
          background: '#38bdf8',
          border: 'none',
          color: '#020304',
          fontSize: '27px',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(56,189,248,0.4)',
          float: 'right'
        }}
        aria-label="Open Portfolio AI Assistant"
      >
        {isOpen ? '×' : '✦'}
      </button>

    </div>
  );
};


// ================= HOMEPAGE COMPONENT =================

const HomePage = () => {

  const canvasRef = useRef(null);

  // PARTICLE ANIMATION

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = '100%';
      canvas.style.height = '100%';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = [];

      for (let i = 0; i < 100; i++) {

        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 2 + 1,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25
        });

      }

    };

    const drawParticles = () => {

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );

      particles.forEach(particle => {

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = 'rgba(56,189,248,0.55)';

        ctx.shadowBlur = 10;
        ctx.shadowColor = '#38bdf8';

        ctx.fill();

        ctx.shadowBlur = 0;

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x > window.innerWidth) particle.x = 0;
        if (particle.x < 0) particle.x = window.innerWidth;

        if (particle.y > window.innerHeight) particle.y = 0;
        if (particle.y < 0) particle.y = window.innerHeight;

      });

      animationFrameId = requestAnimationFrame(drawParticles);

    };

    resizeCanvas();
    drawParticles();

    window.addEventListener('resize', resizeCanvas);

    return () => {

      window.removeEventListener('resize', resizeCanvas);

      cancelAnimationFrame(animationFrameId);

    };

  }, []);


  // FEATURE CARD STYLE

  const featureBoxStyle = {

    backgroundColor: 'rgba(255,255,255,0.03)',

    padding: '2rem',

    borderRadius: '12px',

    border: '1px solid #38bdf8',

    boxShadow: '0 0 10px rgba(56,189,248,0.2)',

    transition: 'transform 0.2s ease-in-out',

    position: 'relative',

    zIndex: 1

  };


  // ABOUT AND CONTACT STYLE

  const genericBoxStyle = {

    backgroundColor: 'rgba(255,255,255,0.03)',

    padding: '3rem 2rem',

    borderRadius: '12px',

    border: '1px solid #374151',

    maxWidth: '800px',

    margin: '4rem auto',

    textAlign: 'center',

    position: 'relative',

    zIndex: 1

  };


  return (

    <div
      className="homepage-container"
      style={{
        backgroundColor: '#000',
        minHeight: '100vh',
        color: '#e5e7eb',
        position: 'relative'
      }}
    >

      {/* BACKGROUND PARTICLES */}

      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <Navbar />

      <main style={{
        marginTop: '8rem',
        padding: '0 4rem',
        position: 'relative',
        zIndex: 1
      }}>

        {/* HERO SECTION */}

        <section
          className="hero"
          style={{
            textAlign: 'center',
            padding: '6rem 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >

          <div className="hero-content">

            <h1 style={{
              fontSize: '3.5rem',
              fontWeight: '900',
              lineHeight: '1.2',
              marginBottom: '1.5rem'
            }}>

              Create A Portfolio That

              <br />

              <span style={{
                color: '#38bdf8'
              }}>
                Truly Stands Out
              </span>

            </h1>

            <p style={{
              fontSize: '1.25rem',
              color: '#9ca3af',
              maxWidth: '700px',
              margin: '0 auto 2.5rem'
            }}>
              Design, develop, and deploy your professional personal brand effortlessly.
            </p>

            <div
              className="hero-btns"
              style={{
                display: 'flex',
                gap: '1.5rem',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}
            >

              <Link
                to="/create"
                className="hero-btn-primary"
                style={{
                  backgroundColor: '#38bdf8',
                  color: '#020304',
                  padding: '0.8rem 2rem',
                  borderRadius: '99px',
                  textDecoration: 'none',
                  fontWeight: '700'
                }}
              >
                Build My Portfolio
              </Link>

              <a
                href="#features"
                className="hero-btn-secondary"
                style={{
                  backgroundColor: 'transparent',
                  color: '#e5e7eb',
                  padding: '0.8rem 2rem',
                  borderRadius: '99px',
                  textDecoration: 'none',
                  fontWeight: '500',
                  border: '1px solid #374151'
                }}
              >
                Explore Features
              </a>

            </div>

          </div>

        </section>


        {/* FEATURES SECTION */}

        <section
          id="features"
          className="benefits"
          style={{
            padding: '5rem 0',
            textAlign: 'center'
          }}
        >

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '3rem'
          }}>
            Everything You <span style={{
              color: '#38bdf8'
            }}>
              Need
            </span>
          </h2>

          <div
            className="benefit-cards"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: '2rem'
            }}
          >

            <div
              className="feature-box hover-box"
              style={featureBoxStyle}
            >

              <h3 style={{
                fontSize: '1.5rem',
                marginBottom: '1rem'
              }}>
                Professional Templates
              </h3>

              <p style={{
                color: '#9ca3af'
              }}>
                Beautiful, responsive designs to choose from.
              </p>

            </div>


            <div
              className="feature-box hover-box"
              style={featureBoxStyle}
            >

              <h3 style={{
                fontSize: '1.5rem',
                marginBottom: '1rem'
              }}>
                Easy Deployment
              </h3>

              <p style={{
                color: '#9ca3af'
              }}>
                Push your site live with just standard procedure.
              </p>

            </div>


            <div
              className="feature-box hover-box"
              style={featureBoxStyle}
            >

              <h3 style={{
                fontSize: '1.5rem',
                marginBottom: '1rem'
              }}>
                AI Assistant
              </h3>

              <p style={{
                color: '#9ca3af'
              }}>
                Get guidance from our smart chatbot.
              </p>

            </div>

          </div>

        </section>


        {/* ABOUT SECTION */}

        <section
          id="about"
          style={genericBoxStyle}
        >

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem'
          }}>
            About <span style={{
              color: '#38bdf8'
            }}>
              Us
            </span>
          </h2>

          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            lineHeight: '1.6'
          }}>
            We help you build your personal brand with powerful AI-driven tools, making portfolio and resume creation effortless.
          </p>

        </section>


        {/* CONTACT SECTION */}

        <section
          id="contact"
          style={genericBoxStyle}
        >

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem'
          }}>
            Get In <span style={{
              color: '#38bdf8'
            }}>
              Touch
            </span>
          </h2>

          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            lineHeight: '1.6',
            marginBottom: '2rem'
          }}>
            Have questions? We're here to help you succeed.
          </p>

          <button
            style={{
              backgroundColor: '#38bdf8',
              color: '#020304',
              padding: '0.8rem 2.5rem',
              borderRadius: '99px',
              border: 'none',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Contact Us
          </button>

        </section>

      </main>


      <Footer />

      {/* CHATBOT INTEGRATION */}

      <PortfolioChatbot />

    </div>

  );

};


// ================= NAVBAR =================
// ================= NAVBAR (RESPONSIVE) =================

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = {
    textDecoration: "none",
    color: "#9ca3af",
    fontSize: "1rem",
    fontWeight: "500",
  };

  return (
    <>
      <style>{`
        .hp-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          box-sizing: border-box;
          padding: 1.5rem 4rem;
          background-color: #000000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
          border-bottom: 1px solid #1f2937;
        }
        .hp-nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .hp-nav-toggle {
          display: none;
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 1.75rem;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .hp-navbar {
            padding: 1rem 1.5rem;
          }
          .hp-nav-toggle {
            display: block;
          }
          .hp-nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: #000000;
            border-bottom: 1px solid #1f2937;
            padding: 1.5rem 1rem;
            gap: 1.25rem;
            text-align: center;
            box-sizing: border-box;
          }
          .hp-nav-links.open {
            display: flex;
          }
          .hp-nav-links a {
            width: 100%;
            padding: 0.5rem 0;
            display: block;
          }
        }
      `}</style>

      <nav className="hp-navbar">
        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          Portfolio<span style={{ color: "#38bdf8" }}>Builder</span>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="hp-nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <div className={`hp-nav-links ${menuOpen ? "open" : ""}`}>
          <a
            href="#features"
            style={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="#about"
            style={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#contact"
            style={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
          <Link
            to="/dashboard"
            style={navLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/create"
            onClick={() => setMenuOpen(false)}
            style={{
              textDecoration: "none",
              backgroundColor: "#38bdf8",
              color: "#000",
              padding: "0.6rem 1.5rem",
              borderRadius: "99px",
              fontWeight: "60",
              display: "inline-block",
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </>
  );
};

// ================= FOOTER =================

const Footer = () => (
  <footer style={{
    padding: '3rem 4rem',
    borderTop: '1px solid #1f2937',
    textAlign: 'center',
    color: '#6b7280',
    position: 'relative',
    zIndex: 1
  }}>
    © 2026 Portfolio Builder AI. Created for You.
  </footer>
);


export default HomePage;