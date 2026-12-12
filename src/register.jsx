import React, { useState } from 'react';
import './style.css';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google'; // 🚀 Import OAuth Provider & Login SDK

// 🌐 Live Render Backend API
const API_BASE_URL = "https://portfolio-builder-backend-jdhz.onrender.com";

// 🔑 Aapki Exact Google Client ID
const GOOGLE_CLIENT_ID = "488520859951-q0jgirdek0ii4kq2s65jjir09d1qno6n.apps.googleusercontent.com";

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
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

    // STANDARD REGISTER API
    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError('Please fill all fields.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/api/auth/register`, { // 👈 Fixed: Now hitting Live Render API instead of localhost
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    fullName: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed.');
            }

            alert('Registration successful! Please login.');
            navigate('/login');

        } catch (err) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    // 🚀 GOOGLE AUTH SUCCESS HANDLER (Google button isse connect hoga)
    const handleGoogleSuccess = async (credentialResponse) => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/google`, { // 👈 Fixed: Google register route correctly configured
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

            // Save details & Redirect (Direct register + login session setup)
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            alert(`Welcome, ${data.user.fullName || 'User'}!`);
            navigate('/dashboard');

        } catch (err) {
            setError(err.message || 'Google Authentication failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleError = () => {
        setError('Google Sign-In was unsuccessful. Please check your browser popup permissions.');
    };

    return (
        // 🔒 Wrapped inside GoogleOAuthProvider
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
            <div
                className="register-container"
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
                        <Link to="/login" className="auth-nav-btn">
                            Log In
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
                        Get <span>Started</span>
                    </h1>

                    <p
                        style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-subtle)',
                            marginBottom: '2rem'
                        }}
                    >
                        Create your account to begin building your professional portfolio.
                    </p>

                    <form
                        onSubmit={handleRegister}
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
                        {/* Full Name */}
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label
                                style={{
                                    display: 'block',
                                    color: 'var(--text-main)',
                                    marginBottom: '0.5rem',
                                    fontSize: '1rem'
                                }}
                            >
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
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
                                placeholder="Enter your full name"
                            />
                        </div>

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
                        <div style={{ marginBottom: '1.25rem' }}>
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
                                minLength={8}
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
                                placeholder="Minimum 8 characters"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div style={{ marginBottom: '1.75rem' }}>
                            <label
                                style={{
                                    display: 'block',
                                    color: 'var(--text-main)',
                                    marginBottom: '0.5rem',
                                    fontSize: '1rem'
                                }}
                            >
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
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
                                placeholder="Confirm your password"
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

                        {/* Register Button */}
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
                            {loading ? 'Creating Account...' : 'Register'}
                        </button>

                        {/* 🎨 Styled Google Signup Button */}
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
                            <span>Already have an account?</span>
                            <Link
                                to="/login"
                                style={{
                                    color: 'var(--accent)',
                                    marginLeft: '0.5rem',
                                    textDecoration: 'none',
                                    fontWeight: 'bold'
                                }}
                            >
                                Log in instead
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

export default Register;
