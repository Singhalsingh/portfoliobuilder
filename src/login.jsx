import React, { useState } from 'react';
import './style.css';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'; // 🚀 Import OAuth Provider & Login SDK

// 🌐 Dynamic API URL setup (Local me Localhost aur Production me Render ka Live URL)
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000' 
    : 'https://portfolio-builder-backend-fby7.onrender.com'; // 👈 Apne live Render URL se isse replace kar sakte hain

// 🔑 Google Client ID (Local aur Environment se detect karne ke liye)
const GOOGLE_CLIENT_ID = "488520859051-q0jgirdek0ii4kq2s65jjin09d1qno6n.apps.googleusercontent.com"; // Aapka client ID

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // STANDARD LOGIN API
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please enter email and password.');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // Save JWT Token & User Details
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            alert(`Welcome back, ${data.user.fullName}!`);
            navigate('/dashboard');

        } catch (err) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    // 🚀 GOOGLE AUTH SUCCESS HANDLER
    const handleGoogleSuccess = async (credentialResponse) => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/google`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token: credentialResponse.credential })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Google Sign-In failed.');
            }

            // Save token and user info to LocalStorage
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            alert(`Welcome back, ${data.user.fullName}!`);
            navigate('/dashboard');

        } catch (err) {
            setError(err.message || 'Google Authentication failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleError = () => {
        setError('Google Sign-In was unsuccessful. Please try again.');
    };

    return (
        // 🔒 Wrapped inside GoogleOAuthProvider
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
            <div
                className="login-container"
                style={{
                    paddingTop: '0',
                    paddingBottom: '2rem',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    boxSizing: 'border-box',
                    position: 'relative'
                }}
            >
                <header 
                    className="auth-navbar"
                    style={{
                        width: '100%',
                        maxWidth: '1400px',
                        padding: '1.5rem 2rem',
                        margin: '0 auto',
                        boxSizing: 'border-box'
                    }}
                >
                    <div className="auth-logo">
                        Portfolio <span>Builder</span>
                    </div>
                    <nav className="auth-nav-links">
                        <Link to="/">Home</Link>
                        <Link to="/register" className="auth-nav-btn">
                            Register
                        </Link>
                    </nav>
                </header>

                <main
                    style={{
                        textAlign: 'center',
                        width: '100%',
                        maxWidth: '900px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        marginTop: '2rem',
                        flex: '1'
                    }}
                >
                    <h1
                        style={{
                            fontSize: '3rem',
                            fontWeight: '900',
                            color: 'var(--text-main)',
                            marginBottom: '0.75rem'
                        }}
                    >
                        Welcome <span>Back</span>
                    </h1>

                    <p
                        style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-subtle)',
                            marginBottom: '2rem'
                        }}
                    >
                        Enter your credentials below to access your account.
                    </p>

                    <form
                        onSubmit={handleLogin}
                        style={{
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '12px',
                            padding: '2.5rem 3rem',
                            textAlign: 'left',
                            width: '100%',
                            maxWidth: '500px',
                            margin: '0 auto 2rem auto',
                            boxSizing: 'border-box',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
                        }}
                    >
                        {/* Email */}
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label
                                style={{
                                    display: 'block',
                                    color: 'var(--text-main)',
                                    marginBottom: '0.5rem',
                                    fontSize: '1rem'
                                }}
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.85rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-main)',
                                    color: 'var(--text-main)',
                                    fontSize: '0.95rem',
                                    boxSizing: 'border-box'
                                }}
                                placeholder="you@company.com"
                            />
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '1.75rem' }}>
                            <label
                                style={{
                                    display: 'block',
                                    color: 'var(--text-main)',
                                    marginBottom: '0.5rem',
                                    fontSize: '1rem'
                                }}
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.85rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    backgroundColor: 'var(--bg-main)',
                                    color: 'var(--text-main)',
                                    fontSize: '0.95rem',
                                    boxSizing: 'border-box'
                                }}
                                placeholder="••••••••"
                            />
                        </div>

                        {error && (
                            <p
                                style={{
                                    color: '#ef4444',
                                    marginBottom: '1.25rem',
                                    textAlign: 'center',
                                    fontSize: '0.9rem'
                                }}
                            >
                                {error}
                            </p>
                        )}

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="hero-btn-primary"
                            style={{
                                width: '100%',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                marginBottom: '1.5rem',
                                padding: '0.85rem 1rem',
                                fontSize: '1.1rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                opacity: loading ? 0.7 : 1,
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {loading ? 'Logging In...' : 'Log In'}
                        </button>

                        {/* Styled Google Login Button layout */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1.25rem', gap: '1rem' }}>
                            <div style={{ color: 'var(--text-subtle)', fontSize: '0.85rem', letterSpacing: '1px' }}>─ OR ─</div>
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={handleGoogleError}
                                theme="filled_blue"
                                shape="pill"
                                text="continue_with"
                                size="large"
                                width="100%"
                            />
                        </div>

                        <div
                            style={{
                                textAlign: 'center',
                                color: 'var(--text-subtle)',
                                fontSize: '0.9rem',
                                marginTop: '1.5rem'
                            }}
                        >
                            <span>New here?</span>
                            <Link
                                to="/register"
                                style={{
                                    color: 'var(--accent)',
                                    marginLeft: '0.5rem',
                                    textDecoration: 'none',
                                    fontWeight: 'bold'
                                }}
                            >
                                Create an account
                            </Link>
                        </div>
                    </form>
                </main>

                <footer
                    className="footer-area"
                    style={{
                        padding: '1.5rem',
                        textAlign: 'center',
                        borderTop: '1px solid var(--border-color)',
                        marginTop: 'auto',
                        width: '100%',
                        maxWidth: '1400px'
                    }}
                >
                    <p style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
                        &copy; 2026 Portfolio Builder AI. Created for the future.
                    </p>
                </footer>
            </div>
        </GoogleOAuthProvider>
    );
};

export default Login;
