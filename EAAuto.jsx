import React, { useEffect, useState, useRef } from 'react';

export default function EAAuto() {
    const [formStatus, setFormStatus] = useState('idle');

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = document.querySelectorAll('.reveal');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    // Set document meta tags for SEO when component mounts
    useEffect(() => {
        document.title = "EA-AUTO | Votre Garage Automobile de Confiance";
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute("content", "EA-AUTO : Garage automobile expert en réparation, diagnostic auto, pneumatiques, detailing et achat/vente de véhicules toutes marques.");
        } else {
            const meta = document.createElement('meta');
            meta.name = "description";
            meta.content = "EA-AUTO : Garage automobile expert en réparation, diagnostic auto, pneumatiques, detailing et achat/vente de véhicules toutes marques.";
            document.head.appendChild(meta);
        }
    }, []);

    const handleContactSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
            setTimeout(() => setFormStatus('idle'), 5000);
        }, 1500);
    };

    const services = [
        {
            title: "Diagnostic Auto",
            desc: "Analyse électronique de pointe pour identifier toute panne.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
            ),
            accent: "var(--neon-cyan)"
        },
        {
            title: "Mécanique Générale",
            desc: "Réparation complète, moteur, freinage, distribution.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
            ),
            accent: "var(--mech-orange)"
        },
        {
            title: "Toutes Marques",
            desc: "Expertise multimarque avec pièces de qualité d'origine.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            ),
            accent: "var(--neon-cyan)"
        },
        {
            title: "Pneumatiques",
            desc: "Montage, équilibrage et géométrie 3D.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /><line x1="12" y1="2" x2="12" y2="8" /><line x1="12" y1="16" x2="12" y2="22" /><line x1="2" y1="12" x2="8" y2="12" /><line x1="16" y1="12" x2="22" y2="12" /></svg>
            ),
            accent: "var(--mech-orange)"
        },
        {
            title: "Nettoyage & Detailing",
            desc: "Remise à neuf, lustrage et protection céramique.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>
            ),
            accent: "var(--neon-cyan)"
        },
        {
            title: "Vente / Achat / Reprise",
            desc: "Véhicules d'occasion révisés et garantis.",
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5c-1.1 0-2 .9-2 2v2" /><circle cx="8.5" cy="7" r="4" /><polyline points="17 11 19 13 23 9" /></svg>
            ),
            accent: "var(--mech-orange)"
        }
    ];

    const brands = ["Renault", "Peugeot", "BMW", "Audi", "Mercedes-Benz", "Toyota", "Volkswagen", "Porsche", "Ferrari", "Ford"];

    const reviews = [
        { name: "Thomas M.", text: "Service impeccable, très pro. Mon Audi tourne comme une horloge." },
        { name: "Sophie L.", text: "Transparents sur les prix et rapides. Je recommande à 100% EA-AUTO." },
        { name: "Karim B.", text: "Le detailing a redonné une seconde jeunesse à ma voiture, incroyable !" },
        { name: "Claire D.", text: "Diagnostic précis et réparation rapide. Une équipe d'experts." },
        { name: "Antoine G.", text: "Achat d'un véhicule d'occasion au top, révisé de A à Z." }
    ];

    return (
        <div className="ea-app">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap');

        :root {
          --bg-dark: #050505;
          --bg-darker: #020202;
          --neon-cyan: #00e5ff;
          --mech-orange: #ff6600;
          --text-light: #f4f4f5;
          --text-muted: #a1a1aa;
          --glass-bg: rgba(10, 10, 10, 0.6);
          --glass-border: rgba(255, 255, 255, 0.08);
          --font-display: 'Syne', sans-serif;
          --font-body: 'Inter', sans-serif;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--bg-dark);
          color: var(--text-light);
          font-family: var(--font-body);
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        /* Grain Overlay */
        .grain-overlay {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          pointer-events: none;
          z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.04;
        }

        /* Typography */
        h1, h2, h3, .logo-text {
          font-family: var(--font-display);
          font-weight: 700;
        }

        /* Navbar */
        .glass-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--glass-border);
          z-index: 100;
          transition: all 0.3s ease;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-accent {
          color: var(--mech-orange);
        }

        .nav-links {
          display: none;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--text-light);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--neon-cyan);
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 5%;
          overflow: hidden;
          padding-top: 70px;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.08) 0%, var(--bg-dark) 60%);
          z-index: -1;
        }
        
        .hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 0%, var(--bg-dark) 100%);
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          z-index: 1;
        }

        .hero-title {
          font-size: clamp(3rem, 10vw, 6rem);
          line-height: 1;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          background: linear-gradient(to right, #fff, #a1a1aa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          color: var(--text-muted);
          margin-bottom: 3rem;
          font-weight: 400;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: transparent;
          color: var(--neon-cyan);
          border: 1px solid var(--neon-cyan);
          padding: 1rem 2rem;
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          border-radius: 2px;
          text-decoration: none;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: var(--neon-cyan);
          z-index: -1;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.4s cubic-bezier(0.77, 0, 0.175, 1);
        }

        .cta-button:hover {
          color: var(--bg-dark);
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.4);
        }

        .cta-button:hover::before {
          transform: scaleX(1);
          transform-origin: left;
        }

        /* Pulse Animation for CTA */
        .pulse-ring {
          position: absolute;
          border-radius: 50%;
          width: 200px; height: 200px;
          border: 1px solid var(--mech-orange);
          animation: pulse 3s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
          opacity: 0;
          pointer-events: none;
          z-index: -2;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
        }

        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }

        /* Sections General */
        section {
          padding: 6rem 5%;
          position: relative;
        }

        .section-header {
          margin-bottom: 4rem;
        }

        .section-tag {
          color: var(--mech-orange);
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          display: block;
          margin-bottom: 0.5rem;
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          color: white;
        }

        /* Services Grid */
        .services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        .service-card {
          background: rgba(20, 20, 20, 0.4);
          border: 1px solid var(--glass-border);
          padding: 2.5rem 2rem;
          border-radius: 4px;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .service-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .service-card:hover {
          transform: translateY(-5px);
          background: rgba(30, 30, 30, 0.6);
          border-color: rgba(255, 255, 255, 0.15);
        }

        .service-card:hover::after {
          transform: scaleX(1);
        }

        .service-icon {
          width: 48px; height: 48px;
          margin-bottom: 1.5rem;
          color: var(--accent);
          transition: transform 0.4s ease;
        }

        .service-card:hover .service-icon {
          transform: scale(1.1);
        }

        .service-card h3 {
          font-size: 1.3rem;
          margin-bottom: 1rem;
          color: white;
        }

        .service-card p {
          color: var(--text-muted);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        /* Marquee */
        .marquee-container {
          padding: 3rem 0;
          background: var(--bg-darker);
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          overflow: hidden;
          white-space: nowrap;
          display: flex;
          position: relative;
        }
        
        .marquee-container::before, .marquee-container::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 50px;
          z-index: 2;
        }
        .marquee-container::before {
          left: 0;
          background: linear-gradient(to right, var(--bg-darker), transparent);
        }
        .marquee-container::after {
          right: 0;
          background: linear-gradient(to left, var(--bg-darker), transparent);
        }

        .marquee-content {
          display: flex;
          gap: 4rem;
          padding: 0 2rem;
          animation: scroll 30s linear infinite;
        }
        
        .marquee-item {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.3);
          text-transform: uppercase;
          transition: color 0.3s;
        }
        
        .marquee-item:hover {
          color: var(--neon-cyan);
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 2rem)); }
        }

        /* Reviews */
        .reviews-section {
          background: var(--bg-darker);
        }

        .reviews-carousel {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding-bottom: 2rem;
          scrollbar-width: none; /* Firefox */
        }
        
        .reviews-carousel::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }

        .review-card {
          min-width: 300px;
          flex: 0 0 85%;
          scroll-snap-align: center;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          padding: 2.5rem;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .stars {
          color: #FFB800;
          display: flex;
          gap: 4px;
        }

        .review-text {
          font-style: italic;
          color: var(--text-light);
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .review-author {
          margin-top: auto;
          font-weight: 600;
          color: var(--neon-cyan);
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 1px;
        }

        /* Contact Section */
        .contact-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
        }
        
        .contact-info p {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .contact-icon {
          color: var(--mech-orange);
          width: 24px; height: 24px;
        }

        .contact-form {
          background: rgba(20, 20, 20, 0.6);
          padding: 2.5rem;
          border: 1px solid var(--glass-border);
          border-radius: 8px;
        }

        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
        }

        .form-input, .form-select, .form-textarea {
          width: 100%;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid var(--glass-border);
          color: white;
          padding: 1rem;
          border-radius: 4px;
          font-family: var(--font-body);
          font-size: 1rem;
          transition: all 0.3s ease;
          outline: none;
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 15px rgba(0, 229, 255, 0.15);
        }

        .submit-btn {
          width: 100%;
          background: var(--mech-orange);
          color: white;
          border: none;
          padding: 1.2rem;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1.1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.3s ease;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .submit-btn:hover {
          background: #e65c00;
          box-shadow: 0 0 20px rgba(255, 102, 0, 0.4);
        }

        .submit-btn:disabled {
          background: #333;
          color: #888;
          cursor: not-allowed;
          box-shadow: none;
        }
        
        .btn-loader {
          width: 20px; height: 20px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin { 100% { transform: rotate(360deg); } }

        .form-success {
          background: rgba(0, 229, 255, 0.1);
          border: 1px solid var(--neon-cyan);
          color: var(--neon-cyan);
          padding: 1rem;
          border-radius: 4px;
          margin-bottom: 1.5rem;
          text-align: center;
          font-weight: 500;
          animation: fade-in 0.5s ease;
        }

        /* Footer */
        .footer {
          background: var(--bg-darker);
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 4rem 5% 2rem;
          text-align: center;
        }
        
        .footer-logo {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 800;
          color: white;
          margin-bottom: 1rem;
        }
        
        .footer-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .footer-links a:hover {
          color: var(--mech-orange);
        }
        
        .footer-legal {
          color: #555;
          font-size: 0.85rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 2rem;
        }

        /* Animations */
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.215, 0.61, 0.355, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .delay-1 { transition-delay: 0.1s; }
        .delay-2 { transition-delay: 0.2s; }
        .delay-3 { transition-delay: 0.3s; }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Media Queries */
        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .services-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
          .review-card { flex: 0 0 50%; min-width: 350px; }
          .contact-container { grid-template-columns: 1fr 1fr; }
          .footer { text-align: left; }
          .footer-content { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;}
          .footer-links { margin-bottom: 0; }
        }

        @media (min-width: 1024px) {
          .services-grid { grid-template-columns: repeat(3, 1fr); }
          .review-card { flex: 0 0 35%; }
          .section-title { font-size: 3.5rem; }
        }
      `}</style>

            <div className="grain-overlay"></div>

            {/* Navigation */}
            <nav className="glass-nav">
                <a href="#" className="logo-text">
                    EA<span className="logo-accent">-</span>AUTO
                </a>
                <div className="nav-links">
                    <a href="#services">Services</a>
                    <a href="#avis">Avis</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            {/* Hero Header */}
            <header className="hero" id="accueil">
                <div className="hero-bg"></div>
                <div className="pulse-ring"></div>

                <div className="hero-content">
                    <h1 className="hero-title reveal">Votre Garage de Confiance</h1>
                    <p className="hero-subtitle reveal delay-1">
                        Excellence mécanique, diagnostic de précision et service premium pour tous vos véhicules.
                    </p>
                    <div className="reveal delay-2">
                        <a href="#contact" className="cta-button">Prendre RDV</a>
                    </div>
                </div>
            </header>

            {/* Services Section */}
            <main>
                <section id="services">
                    <header className="section-header reveal">
                        <span className="section-tag">Notre Expertise</span>
                        <h2 className="section-title">Services Auto</h2>
                    </header>

                    <div className="services-grid">
                        {services.map((service, idx) => (
                            <article
                                key={idx}
                                className={`service-card reveal delay-${(idx % 3) + 1}`}
                                style={{ '--accent': service.accent }}
                            >
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Brands Marquee */}
                <div className="marquee-container reveal">
                    <div className="marquee-content">
                        {/* Double the array for infinite scroll effect */}
                        {[...brands, ...brands].map((brand, idx) => (
                            <span key={idx} className="marquee-item">{brand}</span>
                        ))}
                    </div>
                </div>

                {/* Reviews Section */}
                <section id="avis" className="reviews-section">
                    <header className="section-header reveal">
                        <span className="section-tag">Témoignages</span>
                        <h2 className="section-title">Avis Clients</h2>
                    </header>

                    <div className="reviews-carousel reveal delay-1">
                        {reviews.map((review, idx) => (
                            <article key={idx} className="review-card">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                    ))}
                                </div>
                                <p className="review-text">"{review.text}"</p>
                                <span className="review-author">— {review.name}</span>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact">
                    <div className="contact-container">
                        <div className="contact-info reveal">
                            <header className="section-header" style={{ marginBottom: '2rem' }}>
                                <span className="section-tag">Prendre rendez-vous</span>
                                <h2 className="section-title">Contact</h2>
                            </header>
                            <p>
                                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                01 23 45 67 89
                            </p>
                            <p>
                                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                123 Avenue de la Mécanique, 75000 Paris
                            </p>
                            <p>
                                <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                Lun - Ven : 8h00 - 18h30<br />Samedi : 9h00 - 12h30
                            </p>
                        </div>

                        <div className="contact-form-wrapper reveal delay-1">
                            <form className="contact-form" onSubmit={handleContactSubmit}>
                                {formStatus === 'success' && (
                                    <div className="form-success">
                                        Votre demande a été envoyée avec succès. Nous vous recontacterons sous 24h.
                                    </div>
                                )}

                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Nom complet</label>
                                    <input type="text" id="name" className="form-input" required placeholder="Jean Dupont" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone" className="form-label">Numéro de téléphone</label>
                                    <input type="tel" id="phone" className="form-input" required placeholder="06 12 34 56 78" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="service" className="form-label">Service souhaité</label>
                                    <select id="service" className="form-select" required>
                                        <option value="">Sélectionnez un service...</option>
                                        <option value="diagnostic">Diagnostic Auto</option>
                                        <option value="mecanique">Mécanique Générale</option>
                                        <option value="pneus">Pneumatiques</option>
                                        <option value="detailing">Nettoyage & Detailing</option>
                                        <option value="achat">Achat / Vente</option>
                                        <option value="autre">Autre demande</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">Message (optionnel)</label>
                                    <textarea id="message" className="form-textarea" placeholder="Précisez la marque, le modèle et l'immatriculation de votre véhicule..."></textarea>
                                </div>

                                <button type="submit" className="submit-btn" disabled={formStatus === 'submitting'}>
                                    {formStatus === 'submitting' ? <div className="btn-loader"></div> : 'Envoyer la demande'}
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer reveal">
                <div className="footer-content">
                    <div className="footer-logo">
                        EA<span className="logo-accent">-</span>AUTO
                    </div>
                    <div className="footer-links">
                        <a href="#services">Prestations</a>
                        <a href="#avis">Témoignages</a>
                        <a href="#contact">Nous contacter</a>
                    </div>
                </div>
                <div className="footer-legal">
                    &copy; {new Date().getFullYear()} EA-AUTO. Tous droits réservés. | Mentions Légales | Politique de Confidentialité
                </div>
            </footer>
        </div>
    );
}
