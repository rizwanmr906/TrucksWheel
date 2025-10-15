import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import ProfileModal from './ProfileModal';
import AuthModal from './AuthModal';
import { useForm } from '../context/FormContext';
import { useAuth } from '../context/AuthContext';

/**
 * Responsive, accessible navigation bar for TruckWheel
 * - Fixed at top with shadow
 * - Left: circular logo + brand
 * - Right: nav links, search, profile avatar
 * - Mobile: hamburger toggles a vertical dropdown
 */

const NAV_HEIGHT_PX = 70;

const NavBarWrapper = styled.nav`
  position: fixed;
  top: ${props => props.$isFormOpen ? '-100%' : '0'};
  left: 0;
  transition: top 0.3s ease-in-out;
  right: 0;
  height: ${NAV_HEIGHT_PX}px;

  /* Reduce transparency: add semi-opaque backdrop color */
  background: rgba(15, 23, 42, 0.8);

  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.15);
  z-index: 1000; /* Lower than modal overlay's z-index of 2000 */
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

`;

const AddListingContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const AddListingButton = styled(Link)`
  text-decoration: none;
  padding: 10px 14px;
  border-radius: 10px;
  font-weight: 600;
  color: #ffffff;
  background: #000000;
  border: 1px solid #000000;
  transition: all 160ms ease;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  &:hover {
    background: #111111;
  }

  &:focus-visible {
    outline: 3px solid #d1d5db;
    outline-offset: 2px;
  }
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  z-index: 100;
  overflow: hidden;
  opacity: ${({ $isOpen }) => ($isOpen ? '1' : '0')};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transform: translateY(${({ $isOpen }) => ($isOpen ? '0' : '-10px')});
  transition: all 0.2s ease;
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 12px 16px;
  color: #1f2937;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: background 150ms ease;
  text-align: left;
  white-space: nowrap;

  &:hover {
    background: #f3f4f6;
  }

  &:active {
    background: #e5e7eb;
  }
`;

const AddIcon = styled.span`
  color: #ef4444; /* red */
  font-weight: 700;
  margin-right: 8px;
  font-size: 22px;
  line-height: 1;
  display: inline-block;
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LeftGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Logo = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
`;

const Brand = styled.span`
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: 0.2px;
  color: #ffffff;
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavLink = styled(Link)`
  position: relative;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  padding: 8px 6px;
  border-radius: 6px;
  transition: color 160ms ease;

  &:hover {
    color: #ffffff;
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }

  &::after {
    content: '';
    position: absolute;
    left: 8px;
    right: 8px;
    bottom: 4px;
    height: 2px;
    background: transparent;
    transition: background 160ms ease;
  }

  &:hover::after {
    background: #ffffff;
  }
`;

const SearchForm = styled.form`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  width: 260px;
  max-width: 40vw;
  padding: 10px 12px;
  padding-left: 36px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 9999px;
  color: #ffffff;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }

  &:focus {
    outline: none;
    border-color: #93c5fd;
    box-shadow: 0 0 0 3px rgba(147, 197, 253, 0.45);
  }
`;

const SearchIcon = styled.span`
  position: absolute;
  left: 10px;
  color: rgba(255, 255, 255, 0.6);
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const ProfileLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 4px;
    border-radius: 9999px;
  }
`;

const ProfileImg = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  object-fit: cover;
  object-position: center;
  transition: transform 140ms ease, box-shadow 140ms ease;

  &:hover {
    transform: scale(1.04);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
  }
`;

const HamburgerButton = styled.button`
  display: none;

  @media (max-width: 900px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  background: transparent;
  border: none;
  color: #ffffff;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: ${NAV_HEIGHT_PX}px;
  left: 0;
  right: 0;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.2);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 999;
  display: ${({ open }) => (open ? 'block' : 'none')};

  @media (min-width: 901px) {
    display: none;
  }
`;

const MobileMenuInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 16px 16px;
  display: grid;
  gap: 10px;
`;

const MobileSearchForm = styled(SearchForm)`
  order: -1;
`;

const MobileSearchInput = styled(SearchInput)`
  width: 100%;
  max-width: 100%;
`;

const MobileLinks = styled.ul`
  list-style: none;
  margin: 0;
  padding: 6px 0 0 0;
  display: grid;
  gap: 6px;
`;

const MobileLink = styled(Link)`
  display: block;
  padding: 12px 10px;
  border-radius: 10px;
  text-decoration: none;
  color: #ffffff;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }
`;

export default function Navbar() {
  const { isFormOpen } = useForm();
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownOpen && !event.target.closest('[data-profile-dropdown]')) {
        setProfileDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileDropdownOpen]);
  
  // Style for dropdown links
  const dropdownLinkStyle = {
    display: 'block',
    padding: '10px 16px',
    color: '#111827',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'background-color 0.2s',
    textAlign: 'left',
    width: '100%',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: '#f9fafb'
    }
  };

  const navigate = useNavigate();

  // Close menu when resizing to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) {
        if (isOpen) setIsOpen(false);
      } else {
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('q')?.toString().trim();
    if (query) {
      const enc = encodeURIComponent(query);
      navigate(`/search?q=${enc}`);
    }
    setIsOpen(false);
  };

  // Avatar source based on user state
  const avatarSrc = user?.profile_picture || 'https://placehold.co/72x72/png?text=TW';

  return (
    <>
      <NavBarWrapper $isFormOpen={isFormOpen} aria-label="Primary">
        <Inner>
          <LeftGroup>
            <Link to="/" aria-label="Go to TruckWheel home">
              <Logo
                src="images/logo.png"
                alt="TruckWheel logo"
              />
            </Link>
            <Brand>TrucksWheel</Brand>
          </LeftGroup>

          <RightGroup>
            <NavLinks aria-label="Primary navigation">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/listing">Listing</NavLink></li>
              <li><NavLink to="/seller">Seller</NavLink></li>
              <li><NavLink to="/news">News</NavLink></li>
              <li><NavLink to="/about">About Us</NavLink></li>
            </NavLinks>

            <SearchForm role="search" aria-label="Site search" onSubmit={handleSearchSubmit}>
              <SearchIcon aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M21 21l-4.2-4.2M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </SearchIcon>
              <SearchInput
                name="q"
                type="search"
                placeholder="Search…"
                aria-label="Search site"
              />
            </SearchForm>
            <div style={{ position: 'relative' }} data-profile-dropdown>
              <button 
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  position: 'relative'
                }}
                aria-label="View profile"
                aria-expanded={profileDropdownOpen}
              >
                <ProfileImg
                  src={avatarSrc}
                  alt="Profile"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/72x72/png?text=TW'; }}
                />
              </button>
              {profileDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: '12px',
                  background: 'linear-gradient(to bottom, #ffffff, #fafafa)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)',
                  minWidth: '280px',
                  zIndex: 1000,
                  overflow: 'visible',
                  border: '1px solid #e5e7eb'
                }}>
                  {isAuthenticated ? (
                    <>
                      <div style={{ 
                        padding: '20px', 
                        borderBottom: '1px solid #e5e7eb',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '12px 12px 0 0'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                          <div style={{ position: 'relative' }}>
                            <img 
                              src={avatarSrc} 
                              alt={user.name || 'User'} 
                              style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '3px solid white',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
                              }}
                            />
                            <div style={{
                              position: 'absolute',
                              bottom: '2px',
                              right: '2px',
                              width: '14px',
                              height: '14px',
                              background: '#10b981',
                              border: '2px solid white',
                              borderRadius: '50%'
                            }} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ 
                              fontWeight: '700', 
                              color: 'white',
                              fontSize: '16px',
                              marginBottom: '2px',
                              textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}>
                              {user.name || 'User'}
                            </div>
                            <div style={{ 
                              fontSize: '13px', 
                              color: 'rgba(255, 255, 255, 0.9)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}>
                              {user.email || ''}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style={{ padding: '6px' }}>
                        <button 
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            setProfileModalOpen(true);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 14px',
                            color: '#1f2937',
                            fontSize: '14px',
                            fontWeight: '500',
                            textAlign: 'left',
                            width: '100%',
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#f3f4f6';
                            e.target.style.transform = 'translateX(2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.transform = 'translateX(0)';
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                          My Profile
                        </button>
                        <button 
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            navigate('/settings');
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 14px',
                            color: '#1f2937',
                            fontSize: '14px',
                            fontWeight: '500',
                            textAlign: 'left',
                            width: '100%',
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#f3f4f6';
                            e.target.style.transform = 'translateX(2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.transform = 'translateX(0)';
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 1v6m0 6v6m-9-9h6m6 0h6" />
                          </svg>
                          Settings
                        </button>
                        <div style={{ 
                          height: '1px', 
                          background: '#e5e7eb', 
                          margin: '6px 8px' 
                        }} />
                        <button 
                          type="button"
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            logout();
                            navigate('/');
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 14px',
                            color: '#ef4444',
                            fontSize: '14px',
                            fontWeight: '600',
                            textAlign: 'left',
                            width: '100%',
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#fee2e2';
                            e.target.style.transform = 'translateX(2px)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.transform = 'translateX(0)';
                          }}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                          </svg>
                          Sign Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <div style={{ padding: '20px', textAlign: 'center' }}>
                      <div style={{ 
                        width: '64px', 
                        height: '64px', 
                        margin: '0 auto 16px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>
                      <p style={{ 
                        marginBottom: '16px', 
                        color: '#6b7280',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}>
                        Sign in to access your account
                      </p>
                      <button 
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          setShowAuthModal(true);
                        }}
                        style={{
                          display: 'block',
                          textAlign: 'center',
                          padding: '10px 20px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          borderRadius: '8px',
                          fontWeight: '600',
                          fontSize: '14px',
                          textDecoration: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          width: '100%',
                          transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-1px)';
                          e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        Sign In
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            

            <AddListingContainer>
              <AddListingButton 
                to="/auth" 
                aria-label="Add listing options" 
                aria-expanded={isDropdownOpen}
                onClick={(e) => {
                  e.preventDefault();
                  setIsDropdownOpen(!isDropdownOpen);
                }}
              >
                <AddIcon aria-hidden>+</AddIcon>
                Add Listing
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginLeft: '4px' }}>
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </AddListingButton>
              <DropdownMenu $isOpen={isDropdownOpen}>
                <DropdownItem 
                  to={isAuthenticated ? "/add-listing" : "#"}
                  onClick={(e) => {
                    setIsDropdownOpen(false);
                    if (!isAuthenticated) {
                      e.preventDefault();
                      setShowAuthModal(true);
                    }
                  }}
                >
                  List Light Vehicles
                </DropdownItem>
                <DropdownItem 
                  to={isAuthenticated ? "/heavy-vehicles" : "#"}
                  onClick={(e) => {
                    setIsDropdownOpen(false);
                    if (!isAuthenticated) {
                      e.preventDefault();
                      setShowAuthModal(true);
                    }
                  }}
                >
                  List Heavy Vehicles
                </DropdownItem>
              </DropdownMenu>
            </AddListingContainer>
          </RightGroup>

          <HamburgerButton
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </HamburgerButton>
        </Inner>
      </NavBarWrapper>

      {/* Mobile dropdown */}
      <MobileMenu id="mobile-menu" role="region" aria-label="Mobile menu" open={isOpen}>
        <MobileMenuInner>
          <MobileSearchForm role="search" aria-label="Site search (mobile)" onSubmit={handleSearchSubmit}>
            <SearchIcon aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 21l-4.2-4.2M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </SearchIcon>
            <MobileSearchInput
              name="q"
              type="search"
              placeholder="Search…"
              aria-label="Search site"
            />
          </MobileSearchForm>

          <MobileLinks aria-label="Primary navigation (mobile)">
            <li><MobileLink to="/" onClick={() => setIsOpen(false)}>Home</MobileLink></li>
            <li><MobileLink to="/about" onClick={() => setIsOpen(false)}>About Us</MobileLink></li>
            <li><MobileLink to="/listing" onClick={() => setIsOpen(false)}>Listing</MobileLink></li>
            <li><MobileLink to="/seller" onClick={() => setIsOpen(false)}>Seller</MobileLink></li>
            <li><MobileLink to="/news" onClick={() => setIsOpen(false)}>News</MobileLink></li>
            <li>
              <MobileLink 
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  if (isAuthenticated) {
                    setProfileModalOpen(true);
                  } else {
                    setShowAuthModal(true);
                  }
                }}
              >
                Profile
              </MobileLink>
            </li>
            <li>
              <MobileLink 
                to={isAuthenticated ? "/add-listing" : "#"}
                onClick={(e) => {
                  setIsOpen(false);
                  if (!isAuthenticated) {
                    e.preventDefault();
                    setShowAuthModal(true);
                  }
                }}
              >
                <AddIcon aria-hidden>+</AddIcon>
                List Light Vehicle
              </MobileLink>
            </li>
            <li>
              <MobileLink 
                to={isAuthenticated ? "/heavy-vehicles" : "#"}
                onClick={(e) => {
                  setIsOpen(false);
                  if (!isAuthenticated) {
                    e.preventDefault();
                    setShowAuthModal(true);
                  }
                }}
              >
                <AddIcon aria-hidden>+</AddIcon>
                List Heavy Vehicle
              </MobileLink>
            </li>
          </MobileLinks>
        </MobileMenuInner>
      </MobileMenu>
      <ProfileModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        user={user}
        onEdit={() => {
          setProfileModalOpen(false);
          navigate('/auth');
        }}
        onSignout={() => {
          setProfileModalOpen(false);
          logout();
          navigate('/');
        }}
      />
      <AuthModal 
        open={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        registrationType="buyer"
      />
    </>
  );
}

// Optional helper to offset page content if needed
export const NavSpacer = styled.div`
  height: ${NAV_HEIGHT_PX}px;
`;


