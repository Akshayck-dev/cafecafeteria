import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Coffee, Menu as MenuIcon } from 'lucide-react';

export const Layout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const isActive = (path: string) => location.pathname === path;

  // Scroll restoration on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle scroll to hide/show navbar and make it solid
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Make background solid if scrolled past 50px
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHidden ? 'hidden' : ''} floating-pill`}>
        <div className="nav-container">
          <Link to="/" className="nav-brand">
            <Coffee size={28} color="var(--accent)" />
            <span className="nav-logo-text desktop-only">Café Italia</span>
          </Link>
          
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <Link to="/" className={isActive('/') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>Experience</Link>
            <Link to="/menu" className={isActive('/menu') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>Our Menu</Link>
            <Link to="/reservations" className={isActive('/reservations') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>Reservations</Link>
            <Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <Link to="/reservations" className="btn btn-outline-accent mobile-only" onClick={() => setMobileMenuOpen(false)}>
              Book Table
            </Link>
          </div>

          <div className="nav-actions">
            <Link to="/reservations" className="btn btn-outline-accent desktop-only">
              Book Table
            </Link>
            <button className="mobile-menu-btn" onClick={toggleMenu}>
              <MenuIcon size={28} />
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Coffee size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
            <div>Café Italia</div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 Café Italia. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};
