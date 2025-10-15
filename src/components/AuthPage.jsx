import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [mode, setMode] = useState('signin');
  const [view, setView] = useState('auth');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [profilePicPreview, setProfilePicPreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const fileInputRef = useRef(null);
  
  const { login, register, isAuthenticated } = useAuth();

  // Function to clear all form fields
  const clearForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setConfirmPassword('');
    setAcceptTerms(false);
    setProfilePic(null);
    setProfilePicPreview('');
    setError('');
  };

  const handleProfilePicChange = (e) => {
    // Preview profile picture without actually saving it
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Only update preview, don't save the actual file
        setProfilePicPreview(URL.createObjectURL(file));
      };
      reader.readAsDataURL(file);
    }
  };

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const from = location.state?.from?.pathname || '/';
  const redirectUrl = searchParams.get('redirect') || from;

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectUrl);
    }
  }, [isAuthenticated, navigate, redirectUrl]);

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    setError('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      if (mode === 'signin') {
        // Handle login
        if (!email || !password) {
          setError('Please fill in all fields');
          setIsLoading(false);
          return;
        }

        const result = await login(email, password);
        if (result.success) {
          clearForm();
          setSuccessMessage('Successfully signed in! Redirecting...');
          setTimeout(() => {
            navigate(redirectUrl);
          }, 1500);
        } else {
          setError(result.error);
        }
      } else {
        // Handle registration
        if (!email || !password || !name) {
          setError('Please fill in all required fields');
          setIsLoading(false);
          return;
        }

        if (password !== confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }

        if (!acceptTerms) {
          setError('Please accept the terms and conditions');
          setIsLoading(false);
          return;
        }

        // Determine registration type based on current page
        // Default to 'buyer' for Profile section, 'seller' for Add Listing sections
        const registrationType = location.pathname.includes('add-listing') || 
                                location.pathname.includes('heavy-vehicles') ? 'seller' : 'buyer';

        const userData = {
          email,
          password,
          name,
          phone,
          profile_picture: profilePicPreview
        };

        const result = await register(userData, registrationType);
        if (result.success) {
          clearForm();
          setSuccessMessage('Account created successfully! Redirecting...');
          setTimeout(() => {
            navigate(redirectUrl);
          }, 2000);
        } else {
          setError(result.error);
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };
  
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div style={{
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      padding: '2rem 0',
    }}>
      <main style={{
        minHeight: 'auto',
        padding: '2rem',
        maxWidth: 720,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: ' #ffffff',
        borderRadius: '12px',
        boxShadow: '10px 10px 10px rgba(0,0,0,0.1)'
      }}>
      {view === 'auth' ? (
        <>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Welcome</h1>
          <p style={{ color: '#64748b', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Sign in to your account or create a new one.</p>
          
          {error && (
            <div style={{
              background: '#fee2e2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '1rem',
              fontSize: '0.9rem'
            }}>
              {error}
            </div>
          )}

          {successMessage && (
            <div style={{
              background: '#d1fae5',
              border: '1px solid #a7f3d0',
              color: '#065f46',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '1rem',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '1.2rem' }}>✓</span>
              {successMessage}
            </div>
          )}

          <div style={{ display: 'flex', gap: 6, marginBottom: '0.5rem' }}>
            <button
              onClick={() => {
                setMode('signin');
                clearForm();
                setSuccessMessage('');
              }}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: mode === 'signin' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                background: mode === 'signin' ? '#eff6ff' : 'white',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setMode('signup');
                clearForm();
                setSuccessMessage('');
              }}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: mode === 'signup' ? '2px solid #2563eb' : '1px solid #cbd5e1',
                background: mode === 'signup' ? '#eff6ff' : 'white',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{
            display: 'grid',
            gap: 10,
            background: 'white',
            padding: '6px 16px 10px',
            border: '1px solid #e2e8f0',
            borderRadius: 12,
            maxHeight: '70vh',
            overflowY: 'auto',
            scrollbarWidth: 'thin',
          }}>
            {mode === 'signup' ? (
              <>
                {/* Profile Picture at Top - Centered */}
                <div className="field" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, paddingTop: '10px' }}>
                  <div 
                    onClick={triggerFileInput}
                    style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      backgroundColor: '#f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      border: '3px dashed #cbd5e1',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2563eb'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#cbd5e1'}
                  >
                    {profilePicPreview ? (
                      <img 
                        src={profilePicPreview} 
                        alt="Profile preview" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    ) : (
                      <div style={{ textAlign: 'center', padding: '10px' }}>
                        <div style={{ fontSize: '24px', marginBottom: '4px' }}>📷</div>
                        <span style={{ color: '#64748b', fontSize: '11px' }}>
                          Click to upload
                        </span>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleProfilePicChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  <span style={{ color: '#64748b', fontSize: '13px', textAlign: 'center' }}>
                    {profilePic ? profilePic.name : 'Upload profile picture (optional)'}
                  </span>
                </div>

                {/* Row 1: Email (full width) */}
                <div className="field" style={{ display: 'grid', gap: 6 }}>
                  <label htmlFor="email" style={{ fontWeight: 700 }}>E-mail</label>
                  <input id="email" type="email" placeholder="ex: myname@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                </div>

                {/* Row 2: Full Name | Phone */}
                <div className="grid-2">
                  <div className="field" style={{ display: 'grid', gap: 6 }}>
                    <label htmlFor="name" style={{ fontWeight: 700 }}>Full Name</label>
                    <input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                  </div>
                  <div className="field" style={{ display: 'grid', gap: 6 }}>
                    <label htmlFor="phone" style={{ fontWeight: 700 }}>Phone Number</label>
                    <input id="phone" type="tel" placeholder="0300-1234567" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                  </div>
                </div>

                {/* Row 3: Password (left) | Confirm Password (right) */}
                <div className="grid-2">
                  <div className="field" style={{ display: 'grid', gap: 6 }}>
                    <label htmlFor="password" style={{ fontWeight: 700 }}>Password</label>
                    <input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                  </div>
                  <div className="field" style={{ display: 'grid', gap: 6 }}>
                    <label htmlFor="confirm" style={{ fontWeight: 700 }}>Confirm Password</label>
                    <input id="confirm" type="password" placeholder="Re-type password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                  </div>
                </div>

                {/* Row 4: Terms & Conditions - Moved from bottom */}
                <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '4px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#334155', fontSize: '14px' }}>
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} />
                    <span>I agree to the <a href="#" style={{ color: '#2563eb', textDecoration: 'none' }}>Terms & Conditions</a></span>
                  </label>
                </div>

                {/* Row 5: Create Account Button - Full Width */}
                <div>
                  <button type="submit" disabled={isLoading} style={{
                    padding: '12px 16px',
                    borderRadius: 10,
                    border: '1px solid #2563eb',
                    background: isLoading ? '#94a3b8' : '#2563eb',
                    color: 'white',
                    fontWeight: 800,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    width: '100%'
                  }}>{isLoading ? 'Creating Account...' : 'Create Account'}</button>
                </div>
              </>
            ) : (
              <>
                <div className="field" style={{ display: 'grid', gap: 6 }}>
                  <label htmlFor="email" style={{ fontWeight: 700 }}>Email</label>
                  <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                </div>
                <div className="field" style={{ display: 'grid', gap: 6 }}>
                  <label htmlFor="password" style={{ fontWeight: 700 }}>Password</label>
                  <input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '12px 14px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); setView('forgot'); }}
                    style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}
                  >
                    Forgot password?
                  </a>
                </div>
                <button type="submit" disabled={isLoading} style={{
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: '1px solid #2563eb',
                  background: isLoading ? '#94a3b8' : '#2563eb',
                  color: 'white',
                  fontWeight: 800,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  width: '100%'
                }}>{isLoading ? 'Signing In...' : 'Sign In'}</button>
              </>
            )}
          </form>
          <style>{`
            .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .field input { height: 46px; }
            @media (max-width: 640px) { .grid-2 { grid-template-columns: 1fr; } }
          `}</style>
        </>
      ) : (
        <div style={{ background: 'white', padding: 16, border: '1px solid #e2e8f0', borderRadius: 12 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 8 }}>Reset password</h2>
          <p style={{ color: '#64748b', marginBottom: 12 }}>Enter your email address and we will send you a reset link.</p>
          <div style={{ display: 'grid', gap: 10 }}>
            <div style={{ display: 'grid', gap: 6 }}>
              <label htmlFor="reset-email" style={{ fontWeight: 600 }}>Email</label>
              <input id="reset-email" type="email" placeholder="you@example.com" style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button type="button" style={{
                padding: '10px 14px',
                borderRadius: 10,
                border: 'none',
                background: '#2563eb',
                color: 'white',
                fontWeight: 800,
                cursor: 'pointer',
              }}>Send reset link</button>
              <button type="button" onClick={() => setView('auth')} style={{
                padding: '10px 14px',
                borderRadius: 10,
                border: '1px solid #cbd5e1',
                background: 'white',
                color: '#0f172a',
                fontWeight: 700,
                cursor: 'pointer',
              }}>Back to sign in</button>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
}
