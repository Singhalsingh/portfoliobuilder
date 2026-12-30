import React, { useEffect, useRef, useState } from 'react';
import './style.css';
import { Link } from 'react-router-dom';

// ================= ADVANCED CHATBOT COMPONENT =================

const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const initialMessage = {
    sender: 'bot',
    text: 'Hey there! 👋 Welcome to Portfolio Builder AI.\nMain aapka personal career assistant hoon! Aap mujhse Portfolio, ATS Resume, Templates ya Skills ke baare mein kuch bhi puch sakte ho.',
    time: getCurrentTime(),
    actionLink: null,
    actionText: null
  };

  const [messages, setMessages] = useState([initialMessage]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, isTyping]);

  // 🧠 SMART AI RESPONSE ENGINE (Supports English + Hinglish + Action Links)
  const getBotResponse = (message) => {
    const msg = message.toLowerCase();

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('namaste') || msg.includes('kaise ho')) {
      return {
        text: 'Hello boss! 👋 Main ekdum badhiya hoon. Bataiye aaj aapका Portfolio banayein ya ATS-friendly Resume?',
        actionLink: '/create',
        actionText: '🚀 Start Building'
      };
    }

    if (msg.includes('portfolio') || msg.includes('create') || msg.includes('banaye') || msg.includes('kaise')) {
      return {
        text: 'Portfolio banana bahut aasan hai! ✨\n1. "Build My Portfolio" par click karein\n2. Apni details, skills aur projects daalein\n3. Ek click mein apna live portfolio deploy karein!',
        actionLink: '/create',
        actionText: '🚀 Build My Portfolio'
      };
    }

    if (msg.includes('resume') || msg.includes('cv') || msg.includes('ats') || msg.includes('non-it') || msg.includes('fresher')) {
      return {
        text: 'Hamare Resume Builder mein 3 pro templates hain:\n💼 Corporate / IT (Classic ATS)\n🎨 Non-IT / Executive (With Profile Photo!)\n🎓 Student / Fresher\n\nAap PDF aur Word (.doc) dono mein download kar sakte ho!',
        actionLink: '/resume-builder',
        actionText: '📄 Open Resume Builder'
      };
    }

    if (msg.includes('template') || msg.includes('design') || msg.includes('theme')) {
      return {
        text: 'Hamare paas IT, Non-IT Executives aur College Freshers ke liye modern, dark-mode aur ATS-friendly templates hain. Aap live preview ke saath ek click mein template switch kar sakte ho!',
        actionLink: '/create',
        actionText: '🎨 Explore Templates'
      };
    }

    if (msg.includes('skill') || msg.includes('competenc')) {
      return {
        text: '💡 Pro Tip:\n• IT Role: React, Node.js, Python, SQL, Git, AWS add karein.\n• Non-IT Role: Project Management, Client Relations, Financial Modeling, MS Excel, Team Leadership daalein.',
        actionLink: null,
        actionText: null
      };
    }

    if (msg.includes('project')) {
      return {
        text: 'Projects aapke portfolio ki jaan hote hain! 🔥\nApne top 2-3 projects ka Title, Bullet points mein impact, aur Live/GitHub link zaroor add karein.',
        actionLink: '/create',
        actionText: '➕ Add Projects Now'
      };
    }

    if (msg.includes('free') || msg.includes('price') || msg.includes('cost') || msg.includes('charge')) {
      return {
        text: 'Ji haan! 🎉 Portfolio Builder aur Resume download (PDF & Word) students aur professionals ke liye 100% FREE hai!',
        actionLink: '/create',
        actionText: '✨ Try For Free'
      };
    }

    if (msg.includes('dashboard') || msg.includes('save') || msg.includes('edit')) {
      return {
        text: 'Aapka saara data Dashboard aur Cloud DB mein safe rehta hai. Wahan se aap kabhi bhi apna portfolio ya resume edit kar sakte ho!',
        actionLink: '/dashboard',
        actionText: '📊 Go to Dashboard'
      };
    }

    if (msg.includes('contact') || msg.includes('support') || msg.includes('help')) {
      return {
        text: 'Koi bhi dikkat ho toh aap homepage ke Contact section se humein message bhej sakte hain. Hum hamesha aapki help ke liye ready hain! 💬',
        actionLink: null,
        actionText: null
      };
    }

    if (msg.includes('thank') || msg.includes('shukriya') || msg.includes('mast') || msg.includes('cool')) {
      return {
        text: 'Most welcome bhai! ❤️ All the best aapke career aur placements ke liye! 🚀',
        actionLink: null,
        actionText: null
      };
    }

    return {
      text: 'Main aapki help kar sakta hoon:\n• Portfolio Creation 🚀\n• ATS Resume (PDF/Word) 📄\n• Best Skills & Projects 💡\n• Dashboard & Templates 🎨\n\nNeeche diye gaye quick buttons par click karke dekhein!',
      actionLink: '/create',
      actionText: 'Explore Builder'
    };
  };

  // 📤 SEND MESSAGE HANDLER (Works for both Input Form & Quick Question Chips)
  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = {
      sender: 'user',
      text: trimmed,
      time: getCurrentTime()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botReply = getBotResponse(trimmed);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botReply.text,
          time: getCurrentTime(),
          actionLink: botReply.actionLink,
          actionText: botReply.actionText
        }
      ]);
    }, 750);
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearChat = () => {
    setMessages([{ ...initialMessage, time: getCurrentTime() }]);
  };

  const quickQuestions = [
    '🚀 How to create portfolio?',
    '📄 Tell me about Resume Builder',
    '💡 Which skills should I add?',
    '🎉 Is it 100% Free?'
  ];

  return (
    <div style={{ position: 'fixed', bottom: '25px', right: '25px', zIndex: 2000 }}>
      {/* 🎨 CHATBOT ANIMATIONS & SCROLLBAR CSS */}
      <style>{`
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(56,189,248,0.45); }
          50% { box-shadow: 0 0 32px rgba(56,189,248,0.85); }
        }
        @keyframes bounceDot {
          0%, 80%, 100% { transform: scale(0); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        .chatbot-window {
          animation: chatSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .chatbot-messages::-webkit-scrollbar {
          width: 5px;
        }
        .chatbot-messages::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .quick-chip:hover {
          background: rgba(56, 189, 248, 0.15) !important;
          border-color: #38bdf8 !important;
          transform: translateY(-1px);
        }
        .typing-dot {
          width: 6px;
          height: 6px;
          background-color: #38bdf8;
          border-radius: 50%;
          display: inline-block;
          margin: 0 2px;
          animation: bounceDot 1.4s infinite ease-in-out both;
        }
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
      `}</style>

      {/* CHATBOT WINDOW */}
      {isOpen && (
        <div
          className="chatbot-window"
          style={{
            width: '380px',
            maxWidth: 'calc(100vw - 30px)',
            height: '540px',
            maxHeight: '75vh',
            background: 'rgba(8, 13, 20, 0.96)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            borderRadius: '20px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(56,189,248,0.18)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            marginBottom: '15px'
          }}
        >
          {/* HEADER */}
          <div
            style={{
              padding: '16px 18px',
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              borderBottom: '1px solid #334155',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#020304',
                  fontWeight: '900',
                  fontSize: '18px'
                }}
              >
                ✦
              </div>
              <div>
                <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '16px', fontWeight: '800' }}>
                  Portfolio AI
                </h3>
                <small style={{ color: '#22c55e', fontSize: '11px', fontWeight: '600' }}>
                  ● Smart Assistant Online
                </small>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                onClick={handleClearChat}
                title="Clear Chat"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid #334155',
                  color: '#94a3b8',
                  borderRadius: '8px',
                  padding: '5px 8px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                🗑️
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '24px',
                  cursor: 'pointer',
                  lineHeight: 1,
                  padding: '0 4px'
                }}
              >
                ×
              </button>
            </div>
          </div>

          {/* MESSAGES AREA */}
          <div
            className="chatbot-messages"
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: message.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '12px 14px',
                    borderRadius:
                      message.sender === 'user'
                        ? '16px 16px 4px 16px'
                        : '16px 16px 16px 4px',
                    background:
                      message.sender === 'user'
                        ? 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)'
                        : '#172033',
                    border: message.sender === 'bot' ? '1px solid #1e293b' : 'none',
                    color: '#f1f5f9',
                    fontSize: '13px',
                    lineHeight: '1.55',
                    whiteSpace: 'pre-line',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                >
                  {message.text}

                  {/* 🔗 ACTIONABLE NAVIGATION BUTTON INSIDE BOT MESSAGE */}
                  {message.actionLink && (
                    <div style={{ marginTop: '10px' }}>
                      <Link
                        to={message.actionLink}
                        style={{
                          display: 'inline-block',
                          background: '#38bdf8',
                          color: '#020304',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          fontSize: '11.5px',
                          fontWeight: '700',
                          textDecoration: 'none',
                          boxShadow: '0 2px 8px rgba(56,189,248,0.3)'
                        }}
                      >
                        {message.actionText} →
                      </Link>
                    </div>
                  )}
                </div>

                {/* TIMESTAMP */}
                {message.time && (
                  <span
                    style={{
                      fontSize: '10px',
                      color: '#64748b',
                      marginTop: '4px',
                      padding: '0 4px'
                    }}
                  >
                    {message.time}
                  </span>
                )}
              </div>
            ))}

            {/* 💬 REAL-TIME TYPING INDICATOR */}
            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '16px 16px 16px 4px',
                    background: '#172033',
                    border: '1px solid #1e293b',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ⚡ INSTANT QUICK QUESTIONS CHIPS */}
          <div
            style={{
              padding: '8px 12px',
              display: 'flex',
              gap: '6px',
              flexWrap: 'wrap',
              borderTop: '1px solid rgba(30, 41, 59, 0.7)',
              background: '#0b111e'
            }}
          >
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                type="button"
                className="quick-chip"
                onClick={() => sendMessage(question)}
                style={{
                  background: '#111827',
                  border: '1px solid #334155',
                  color: '#38bdf8',
                  borderRadius: '20px',
                  padding: '6px 11px',
                  fontSize: '10.5px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {question}
              </button>
            ))}
          </div>

          {/* INPUT BAR */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '12px',
              display: 'flex',
              gap: '8px',
              borderTop: '1px solid #1e293b',
              background: '#0f172a'
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (English / Hinglish)..."
              style={{
                flex: 1,
                minWidth: 0,
                padding: '11px 14px',
                borderRadius: '10px',
                background: '#111827',
                border: '1px solid #334155',
                color: '#fff',
                fontSize: '13px',
                outline: 'none'
              }}
            />

            <button
              type="submit"
              disabled={!input.trim()}
              style={{
                background: input.trim() ? '#38bdf8' : '#1e293b',
                color: input.trim() ? '#020304' : '#64748b',
                border: 'none',
                borderRadius: '10px',
                padding: '0 16px',
                fontWeight: 'bold',
                fontSize: '15px',
                cursor: input.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease'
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
          background: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)',
          border: 'none',
          color: '#020304',
          fontSize: '27px',
          fontWeight: 'bold',
          cursor: 'pointer',
          animation: 'pulseGlow 2.5s infinite',
          float: 'right',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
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
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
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

      <main
        style={{
          marginTop: '8rem',
          padding: '0 4rem',
          position: 'relative',
          zIndex: 1
        }}
      >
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
            <h1
              style={{
                fontSize: '3.5rem',
                fontWeight: '900',
                lineHeight: '1.2',
                marginBottom: '1.5rem'
              }}
            >
              Create A Portfolio That
              <br />
              <span style={{ color: '#38bdf8' }}>Truly Stands Out</span>
            </h1>

            <p
              style={{
                fontSize: '1.25rem',
                color: '#9ca3af',
                maxWidth: '700px',
                margin: '0 auto 2.5rem'
              }}
            >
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
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '3rem'
            }}
          >
            Everything You <span style={{ color: '#38bdf8' }}>Need</span>
          </h2>

          <div
            className="benefit-cards"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
              gap: '2rem'
            }}
          >
            <div className="feature-box hover-box" style={featureBoxStyle}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Professional Templates
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Beautiful, responsive designs to choose from.
              </p>
            </div>

            <div className="feature-box hover-box" style={featureBoxStyle}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Easy Deployment
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Push your site live with just standard procedure.
              </p>
            </div>

            <div className="feature-box hover-box" style={featureBoxStyle}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                AI Assistant
              </h3>
              <p style={{ color: '#9ca3af' }}>
                Get guidance from our smart chatbot.
              </p>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" style={genericBoxStyle}>
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '1.5rem'
            }}
          >
            About <span style={{ color: '#38bdf8' }}>Us</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#9ca3af',
              lineHeight: '1.6'
            }}
          >
            We help you build your personal brand with powerful AI-driven tools, making portfolio and resume creation effortless.
          </p>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" style={genericBoxStyle}>
          <h2
            style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '1.5rem'
            }}
          >
            Get In <span style={{ color: '#38bdf8' }}>Touch</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#9ca3af',
              lineHeight: '1.6',
              marginBottom: '2rem'
            }}
          >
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

// ================= NAVBAR (RESPONSIVE) =================

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = {
    textDecoration: 'none',
    color: '#9ca3af',
    fontSize: '1rem',
    fontWeight: '500'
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
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Portfolio<span style={{ color: '#38bdf8' }}>Builder</span>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="hp-nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation Links */}
        <div className={`hp-nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#features" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#about" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#contact" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Contact
          </a>
          <Link to="/dashboard" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>
          <Link
            to="/create"
            onClick={() => setMenuOpen(false)}
            style={{
              textDecoration: 'none',
              backgroundColor: '#38bdf8',
              color: '#000',
              padding: '0.6rem 1.5rem',
              borderRadius: '99px',
              fontWeight: '600',
              display: 'inline-block'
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
  <footer
    style={{
      padding: '3rem 4rem',
      borderTop: '1px solid #1f2937',
      textAlign: 'center',
      color: '#6b7280',
      position: 'relative',
      zIndex: 1
    }}
  >
    © 2026 Portfolio Builder AI. Created for You.
  </footer>
);

export default HomePage;
