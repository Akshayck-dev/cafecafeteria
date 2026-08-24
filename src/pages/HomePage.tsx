import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RestaurantScrollSequence } from '../components/RestaurantScrollSequence';
import { ArrowRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    // About Section Animations
    gsap.fromTo(
      '.home-about-text > *',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-about',
          start: 'top 70%',
        },
      }
    );

    gsap.fromTo(
      '.home-about-image',
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-about',
          start: 'top 70%',
        },
      }
    );

    // Category Grid Animation
    gsap.fromTo(
      '.category-box',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-categories',
          start: 'top 75%',
        },
      }
    );

    // Featured Cards Animation
    gsap.fromTo(
      '.section-header > *',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.home-featured',
          start: 'top 80%',
        },
      }
    );

    gsap.fromTo(
      '.featured-card',
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-featured',
          start: 'top 70%',
        },
      }
    );

    // Testimonial Animation
    gsap.fromTo(
      '.testimonial-content > *',
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-testimonial',
          start: 'top 60%',
        },
      }
    );

    // CTA Animation
    gsap.fromTo(
      '.cta-box',
      { y: 40, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.home-cta',
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <div className="home-page" ref={pageRef}>
      {/* 1. Hero Scroll Sequence */}
      <RestaurantScrollSequence />

      {/* 2. Welcome / About Section */}
      <section className="home-about">
        <div className="home-container">
          <div className="home-about-grid">
            <div className="home-about-text">
              <span className="section-subtitle">Our Story</span>
              <h2>A Taste of True Italy in Every Bite.</h2>
              <p>
                Founded on a passion for authentic Italian culinary traditions, Café Italia brings the vibrant flavors of Rome directly to your table. We believe in simplicity, quality ingredients, and the magic that happens when good food is shared with great company.
              </p>
              <p>
                Every morning, our pasta is made fresh by hand, and our coffee is roasted to absolute perfection. Come and experience the warmth of Italian hospitality.
              </p>
              <Link to="/about" className="btn-link">
                Discover our story <ArrowRight size={18} />
              </Link>
            </div>
            <div className="home-about-image">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Chef preparing pasta" />
              <div className="experience-badge">
                <span className="years">20+</span>
                <span className="label">Years of<br/>Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid (Inspired by target site) */}
      <section className="home-categories">
        <div className="category-grid-container">
          {/* Row 1: 4 Items */}
          <div className="category-row">
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Antipasti" />
              </div>
              <h3 className="category-title">Antipasti</h3>
            </Link>
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1621996311239-58b49528be40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Fresh Pasta" />
              </div>
              <h3 className="category-title">Fresh Pasta</h3>
            </Link>
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Wood-fired Pizza" />
              </div>
              <h3 className="category-title">Wood-fired Pizza</h3>
            </Link>
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1599933560706-e7dd5bc972b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Risotto" />
              </div>
              <h3 className="category-title">Risotto</h3>
            </Link>
          </div>

          {/* Row 2: 3 Items */}
          <div className="category-row">
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1599458252573-56ae36120de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Secondi" />
              </div>
              <h3 className="category-title">Secondi</h3>
            </Link>
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Dolci" />
              </div>
              <h3 className="category-title">Dolci</h3>
            </Link>
            <Link to="/menu" className="category-box">
              <div className="category-image-wrapper">
                <img src="https://images.unsplash.com/photo-1572116469696-ed70ca883833?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Vino" />
              </div>
              <h3 className="category-title">Vino & Spirits</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Menu Teaser */}
      <section className="home-featured">
        <div className="home-container">
          <div className="section-header center">
            <span className="section-subtitle">Culinary Masterpieces</span>
            <h2>Signature Dishes</h2>
          </div>
          
          <div className="featured-grid">
            <div className="featured-card">
              <img src="https://images.unsplash.com/photo-1621996311239-58b49528be40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Truffle Pasta" />
              <div className="featured-card-content">
                <h3>Truffle Pappardelle</h3>
                <p>Handmade ribbon pasta with wild mushrooms and black truffle cream.</p>
              </div>
            </div>
            <div className="featured-card">
              <img src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Wood-fired Pizza" />
              <div className="featured-card-content">
                <h3>Margherita Verace</h3>
                <p>San Marzano tomatoes, fresh mozzarella di bufala, and basil.</p>
              </div>
            </div>
            <div className="featured-card">
              <img src="https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Tiramisu" />
              <div className="featured-card-content">
                <h3>Classic Tiramisu</h3>
                <p>Espresso-soaked ladyfingers with light mascarpone cream.</p>
              </div>
            </div>
          </div>
          
          <div className="center-action">
            <Link to="/menu" className="btn btn-primary">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* 4. Testimonial / Ambience */}
      <section className="home-testimonial">
        <div className="testimonial-overlay"></div>
        <div className="testimonial-content">
          <div className="stars">
            <Star fill="var(--accent)" color="var(--accent)" size={24} />
            <Star fill="var(--accent)" color="var(--accent)" size={24} />
            <Star fill="var(--accent)" color="var(--accent)" size={24} />
            <Star fill="var(--accent)" color="var(--accent)" size={24} />
            <Star fill="var(--accent)" color="var(--accent)" size={24} />
          </div>
          <blockquote>"The most authentic Italian experience outside of Rome. The handmade pasta and the elegant, cozy atmosphere are simply unmatched."</blockquote>
          <cite>- The Culinary Review</cite>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="home-cta">
        <div className="home-container">
          <div className="cta-box">
            <h2>Ready for an unforgettable evening?</h2>
            <p>Reserve your table today and let us take care of the rest.</p>
            <div className="cta-buttons">
              <Link to="/reservations" className="btn btn-primary">Book a Table</Link>
              <Link to="/contact" className="btn">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
