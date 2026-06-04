"use client";

import { useState, useEffect, useRef } from 'react';
import {
  Compass,
  Menu,
  Zap,
  ArrowRight,
  Play,
  Flame,
  Target,
  Terminal,
  Send,
  Loader,
  Check,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Twitter,
  Instagram,
  Linkedin,
  Heart,
  X,
  Info
} from 'lucide-react';

export default function Home() {
  // Navbar scroll background effect state
  const [scrolled, setScrolled] = useState(false);

  // Stats states
  const [activeDrones, setActiveDrones] = useState(124);
  const [deliveredToday, setDeliveredToday] = useState(14284);

  // Order modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Simulator config states
  const [orderConfig, setOrderConfig] = useState({
    batter: 'Classic Gold',
    filling: 'Masala Ghee Roast',
    floor: '5th Floor'
  });

  // Simulator tracking states
  const [simulatorState, setSimulatorState] = useState('config'); // 'config' | 'tracking' | 'success'
  const [logText, setLogText] = useState("Telemetry active. Drone initialized...");
  const [logTimer, setLogTimer] = useState("ETA: --");

  // Newsletter form state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Refs for tracking animation
  const pathActiveRef = useRef(null);
  const droneMarkerRef = useRef(null);

  // Navbar scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // Stats counter simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Drone fluctuations
      setActiveDrones(prev => {
        if (Math.random() > 0.6) {
          const change = Math.random() > 0.5 ? 1 : -1;
          return Math.max(80, Math.min(150, prev + change));
        }
        return prev;
      });

      // Delivery counter increase
      setDeliveredToday(prev => prev + Math.floor(Math.random() * 2) + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Config selector
  const selectOption = (category, value) => {
    setOrderConfig(prev => ({
      ...prev,
      [category]: value
    }));
  };

  // Launch Simulation
  const launchSimulation = () => {
    setSimulatorState('tracking');
    setLogText("Telemetry active. Drone initialized...");
    setLogTimer("ETA: 8s");

    const logs = [
      { time: 0, msg: "Baking dosa... Stone-griddle pod activated." },
      { time: 1500, msg: "Rolling and loading into thermal capsule. Launching propellers..." },
      { time: 3000, msg: "Takeoff! Climbing to micro-corridor (40 meters)." },
      { time: 4500, msg: "LIDAR tracking online. Crosswinds 8kts. Adjusting telemetry." },
      { time: 6000, msg: "Destination reached. Drone hovering. Initiating winch drop..." },
      { time: 7200, msg: "Thermal seal released. Safe contact registered on balcony." }
    ];

    setTimeout(() => {
      const path = pathActiveRef.current;
      const droneMarker = droneMarkerRef.current;
      if (!path || !droneMarker) return;

      const pathLength = path.getTotalLength();
      let startTime = null;
      const duration = 8000; // 8 seconds flight
      let animationFrameId;

      function animateDrone(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Move the drone along the SVG path
        const currentLength = progress * pathLength;
        const point = path.getPointAtLength(currentLength);
        droneMarker.setAttribute('transform', `translate(${point.x}, ${point.y})`);

        // Telemetry statement logs
        logs.forEach(log => {
          if (elapsed >= log.time) {
            setLogText(log.msg);
          }
        });

        // Timer ETA update
        const eta = Math.max(0, Math.ceil((duration - elapsed) / 1000));
        setLogTimer(eta > 0 ? `ETA: ${eta}s` : `ARRIVED`);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animateDrone);
        } else {
          setTimeout(() => {
            setSimulatorState('success');
          }, 1200);
        }
      }

      animationFrameId = requestAnimationFrame(animateDrone);
    }, 50);
  };

  // Reset Simulation
  const resetSimulation = () => {
    setSimulatorState('config');
    setTimeout(() => {
      const droneMarker = droneMarkerRef.current;
      if (droneMarker) {
        droneMarker.setAttribute('transform', 'translate(50, 220)');
      }
    }, 50);
  };

  // Scroll to Simulator & highlight
  const scrollAndSimulate = () => {
    setIsModalOpen(false);
    const simSection = document.getElementById('how-it-works');
    if (simSection) {
      simSection.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
      const term = document.getElementById('simulator-terminal');
      if (term) {
        term.style.outline = '3px solid var(--accent-saffron)';
        setTimeout(() => {
          term.style.outline = 'none';
        }, 1500);
      }
    }, 800);
  };

  // Modal display toggles
  const openOrderModal = () => {
    setIsModalOpen(true);
  };

  const closeOrderModal = (e) => {
    if (!e || e.target === e.currentTarget || e.currentTarget.classList.contains('close-btn')) {
      setIsModalOpen(false);
    }
  };

  // Newsletter submission
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => {
        setNewsletterSuccess(false);
      }, 5000);
    }
  };

  return (
    <>
      {/* ==========================================
           NAVBAR SECTION
           ========================================== */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-container">
          <a href="#" className="logo">
            <Compass className="logo-icon" />
            <div className="logo-text">Air<span>Dosa</span></div>
          </a>
          
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
          
          <div className="nav-actions">
            <button className="btn btn-secondary" onClick={openOrderModal}>Track Flight</button>
            <button className="btn btn-primary" onClick={openOrderModal}>Order Now</button>
            <button className="mobile-menu-toggle" aria-label="Toggle mobile menu">
              <Menu />
            </button>
          </div>
        </div>
      </nav>

      {/* ==========================================
           HERO SECTION
           ========================================== */}
      <header className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content reveal">
              <div className="hero-badge">
                <Zap style={{ width: '14px', height: '14px' }} />
                India's First Autonomous Food Drone
              </div>
              <h1 className="hero-title">
                Hot, Crispy Dosas.<br />
                <span className="gradient-text saffron-grad">Lowered from the Skies.</span>
              </h1>
              <p className="hero-tagline">
                Why wait in traffic? AirDosa’s autonomous drone fleet delivers fresh, stone-griddled dosas to your balcony in under 7 minutes. Thermal-shielded and steaming hot.
              </p>
              
              <div className="hero-buttons">
                <button className="btn btn-primary" onClick={openOrderModal}>
                  Order Now <ArrowRight />
                </button>
                <a href="#how-it-works" className="btn btn-secondary">
                  Watch Simulator <Play />
                </a>
              </div>
              
              <div className="hero-stats">
                <div className="stat-item">
                  <h3 id="stat-drones">{activeDrones}</h3>
                  <p>Active Drones</p>
                </div>
                <div className="stat-item">
                  <h3>6.8<span style={{ fontSize: '1.2rem', color: 'var(--accent-saffron)' }}>min</span></h3>
                  <p>Avg. Delivery Time</p>
                </div>
                <div className="stat-item">
                  <h3 id="stat-delivered">{deliveredToday.toLocaleString()}</h3>
                  <p>Dosas Delivered Today</p>
                </div>
              </div>
            </div>
            
            <div className="hero-visual reveal">
              <div className="glowing-orb orb-1"></div>
              <div className="glowing-orb orb-2"></div>
              <div className="hero-image-wrapper">
                <img src="/assets/hero_drone_dosa.png" alt="Futuristic AirDosa drone delivering freshly baked dosa" className="hero-image" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ==========================================
           FEATURES SECTION
           ========================================== */}
      <section className="features-sec" id="features">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-badge">Fast-Food Redefined</div>
            <h2 className="section-title">Engineered For Crispy Perfection</h2>
            <p className="section-subtitle">We engineered every step from batter dispatch to balcony drop to ensure you never eat a soggy delivery dosa again.</p>
          </div>
          
          <div className="features-grid">
            {/* Feature 1 */}
            <div className="glass-card feature-card reveal">
              <div className="feature-icon-wrapper">
                <Zap style={{ width: '28px', height: '28px' }} />
              </div>
              <h3>Sub-7 Min Delivery</h3>
              <p>By flying in dedicated low-altitude micro-corridors, our autonomous AI drones bypass city gridlocks completely. Get your food hot and fresh in minutes.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="glass-card feature-card reveal">
              <div className="feature-icon-wrapper">
                <Flame style={{ width: '28px', height: '28px' }} />
              </div>
              <h3>Griddled On Demand</h3>
              <p>No stale food. Your dosa is baked inside local neighborhood autonomous kitchen pods the exact second you checkout, then immediately loaded into a drone thermal pod.</p>
            </div>
            
            {/* Feature 3 */}
            <div className="glass-card feature-card reveal">
              <div className="feature-icon-wrapper">
                <Target style={{ width: '28px', height: '28px' }} />
              </div>
              <h3>Precision Balcony Drop</h3>
              <p>Using LIDAR lasers and winch-lowering technology, our drones safely lower your dosa package exactly onto your balcony, patio table, or flat roof without landing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           HOW IT WORKS & LIVE SIMULATOR
           ========================================== */}
      <section className="simulator-sec" id="how-it-works">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-badge">Live Experience</div>
            <h2 className="section-title">How The Magic Happens</h2>
            <p className="section-subtitle">Configure your custom dosa below and launch a simulated test flight to witness our autonomous network in action.</p>
          </div>
          
          <div className="simulator-grid">
            <div className="steps-container reveal">
              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Customize & Confirm</h3>
                  <p>Choose your flour type (classic, rava, or nutrient-dense ragi) and select your fillings. Pay instantly with UPI.</p>
                </div>
              </div>
              
              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Smart Pod Griddling</h3>
                  <p>Our autonomous kitchen pod pours and griddles your dosa with automated precision, adding ghee, butter, and fillings to crispy golden perfection.</p>
                </div>
              </div>
              
              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Drone Dispatch</h3>
                  <p>The dosa is rolled, packed into a biodegradable thermal cylinder, and locked into a drone. The AI plots the optimal route.</p>
                </div>
              </div>
              
              <div className="step-item">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Balcony Delivery</h3>
                  <p>The drone hovers above your coordinates, gently lowers the thermal capsule on a cable, releases it, and heads back to the pod.</p>
                </div>
              </div>
            </div>
            
            {/* Live Simulator Terminal */}
            <div className="simulator-card reveal" id="simulator-terminal">
              <div className="simulator-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Terminal style={{ color: 'var(--accent-saffron)', width: '18px', height: '18px' }} />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em', color: 'var(--text-white)' }}>AIRDOSA SIMULATOR v2.4</span>
                </div>
                <div className={`status-badge ${simulatorState === 'idle' || simulatorState === 'config' ? 'status-idle' : simulatorState === 'tracking' ? 'status-active' : 'status-success'}`} id="simulator-status-badge">
                  <span className="status-dot"></span>
                  <span id="simulator-status-text">
                    {simulatorState === 'config' && 'SYSTEM READY'}
                    {simulatorState === 'tracking' && 'DRONE DISPATCHED'}
                    {simulatorState === 'success' && 'DELIVERY COMPLETE'}
                  </span>
                </div>
              </div>
              
              <div className="simulator-display">
                {/* STEP 1: CONFIGURATION FORM */}
                {simulatorState === 'config' && (
                  <div className="order-configurator" id="configurator-screen">
                    <div className="form-group">
                      <label>1. Select Dosa Batter</label>
                      <div className="config-options" id="batter-options">
                        <button className={`config-btn ${orderConfig.batter === 'Classic Gold' ? 'active' : ''}`} onClick={() => selectOption('batter', 'Classic Gold')}>Classic Rice</button>
                        <button className={`config-btn ${orderConfig.batter === 'Rava Crispy' ? 'active' : ''}`} onClick={() => selectOption('batter', 'Rava Crispy')}>Rava Onion</button>
                        <button className={`config-btn ${orderConfig.batter === 'Healthy Ragi' ? 'active' : ''}`} onClick={() => selectOption('batter', 'Healthy Ragi')}>Ragi Diet</button>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label>2. Choose Filling</label>
                      <div className="config-options" id="filling-options">
                        <button className={`config-btn ${orderConfig.filling === 'Masala Ghee Roast' ? 'active' : ''}`} onClick={() => selectOption('filling', 'Masala Ghee Roast')}>Masala Roast</button>
                        <button className={`config-btn ${orderConfig.filling === 'Cheese Chilli Podi' ? 'active' : ''}`} onClick={() => selectOption('filling', 'Cheese Chilli')}>Cheese Chilli</button>
                        <button className={`config-btn ${orderConfig.filling === 'Mysore Masala Special' ? 'active' : ''}`} onClick={() => selectOption('filling', 'Mysore Special')}>Mysore Special</button>
                      </div>
                    </div>
                    
                    <div className="form-group" style={{ marginTop: '0.5rem' }}>
                      <label>3. Delivery Balcony Level</label>
                      <div className="config-options" id="floor-options">
                        <button className={`config-btn ${orderConfig.floor === '3rd Floor' ? 'active' : ''}`} onClick={() => selectOption('floor', '3rd Floor')}>3rd Floor</button>
                        <button className={`config-btn ${orderConfig.floor === '5th Floor' ? 'active' : ''}`} onClick={() => selectOption('floor', '5th Floor')}>5th Floor</button>
                        <button className={`config-btn ${orderConfig.floor === 'Penthouse Rooftop' ? 'active' : ''}`} onClick={() => selectOption('floor', 'Penthouse Rooftop')}>Rooftop</button>
                      </div>
                    </div>
                    
                    <button className="btn btn-primary" onClick={launchSimulation} style={{ marginTop: '1rem' }}>
                      <Send /> Launch Delivery Drone!
                    </button>
                  </div>
                )}
                
                {/* STEP 2: ACTIVE TRACKING MAP */}
                <div className="flight-tracker" id="tracker-screen" style={{ display: simulatorState === 'tracking' ? 'block' : 'none' }}>
                  <div className="grid-bg"></div>
                  <svg className="svg-map" viewBox="0 0 400 300">
                    {/* Kitchen Pod Hub */}
                    <circle cx="50" cy="220" r="16" className="map-node hub" />
                    <text x="50" y="250" fill="#00f290" fontSize="10" fontFamily="monospace" textAnchor="middle">KITCHEN HUB 4B</text>
                    
                    {/* Destination */}
                    <circle cx="340" cy="80" r="16" className="map-node home" />
                    <text x="340" y="110" fill="#ff6b00" fontSize="10" fontFamily="monospace" textAnchor="middle">YOUR BALCONY</text>
                    
                    {/* Delivery Path */}
                    <path d="M 50 220 Q 200 130 340 80" className="flight-path" id="flight-path-bg" />
                    <path d="M 50 220 Q 200 130 340 80" className="flight-path-active" id="flight-path-active" ref={pathActiveRef} style={{ animation: simulatorState === 'tracking' ? 'drawPath 8s linear forwards' : 'none' }} />
                    
                    {/* Animating Drone Group */}
                    <g id="drone-marker" ref={droneMarkerRef} transform="translate(50, 220)">
                      <circle cx="0" cy="0" r="8" fill="#ff6b00" className="drone-tracker-icon" />
                      <circle cx="0" cy="0" r="12" stroke="#ff6b00" strokeWidth="1" fill="none" style={{ animation: 'pulse-ring 1.5s infinite' }} />
                      <line x1="-12" y1="-8" x2="12" y2="8" stroke="#ffffff" strokeWidth="1.5" />
                      <line x1="-12" y1="8" x2="12" y2="-8" stroke="#ffffff" strokeWidth="1.5" />
                    </g>
                  </svg>
                  
                  <div className="status-logs">
                    <div className="log-item">
                      <Loader className="log-spinner" style={{ width: '14px', height: '14px' }} />
                      <span id="log-text">{logText}</span>
                    </div>
                    <div id="log-timer" style={{ fontWeight: 700, color: 'var(--text-white)' }}>{logTimer}</div>
                  </div>
                </div>
                
                {/* STEP 3: SUCCESS PANEL */}
                {simulatorState === 'success' && (
                  <div className="delivery-success-screen" id="success-screen" style={{ display: 'flex' }}>
                    <div className="success-icon-wrapper">
                      <Check style={{ width: '45px', height: '45px' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--accent-chutney)' }}>Dosa Safely Lowered!</h3>
                      <p style={{ color: 'var(--text-gray-300)', maxWidth: '380px', fontSize: '0.95rem', margin: '0 auto 1.5rem auto' }}>
                        Your <strong>{orderConfig.batter}</strong> with <strong>{orderConfig.filling}</strong> has landed on your <strong>{orderConfig.floor}</strong> balcony. Dig in while it's crackling!
                      </p>
                      <button className="btn btn-secondary" onClick={resetSimulation}>
                        <RefreshCw /> Fly Another Order
                      </button>
                    </div>
                  </div>
                )}
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           PRICING SECTION
           ========================================== */}
      <section className="pricing-sec" id="pricing">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-badge">Pricing Plans</div>
            <h2 className="section-title">Unlock The Drone Dosa Pass</h2>
            <p className="section-subtitle">Get hot dosas flying into your life regularly with our subscription passes. Zero delivery fees, priority griddles, ultimate speed.</p>
          </div>
          
          <div className="pricing-grid">
            {/* Plan 1 */}
            <div className="glass-card pricing-card reveal">
              <div className="plan-name">Dosa Pass Lite</div>
              <p className="plan-desc">Perfect for satisfying those weekly morning cravings.</p>
              <div className="plan-price">
                <span className="price-currency">₹</span>
                <span className="price-amount">199</span>
                <span className="price-period">/ month</span>
              </div>
              
              <ul className="plan-features">
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> 5 Free Drone Deliveries / mo</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Standard Dispatch Priority</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Access to Classic Menu</li>
                <li className="locked"><XCircle style={{ width: '18px', height: '18px' }} /> No Balcony-Specific Target Tuning</li>
                <li className="locked"><XCircle style={{ width: '18px', height: '18px' }} /> No Access to Special Chef Pods</li>
              </ul>
              
              <button className="btn btn-secondary" onClick={openOrderModal}>Subscribe Now</button>
            </div>
            
            {/* Plan 2 */}
            <div className="glass-card pricing-card premium reveal">
              <div className="popular-badge">Most Popular</div>
              <div className="plan-name" style={{ color: 'var(--accent-saffron-light)' }}>Dosa Club Pro</div>
              <p className="plan-desc">For the true dosa connoisseur who demands speed & variety.</p>
              <div className="plan-price">
                <span className="price-currency">₹</span>
                <span className="price-amount">499</span>
                <span className="price-period">/ month</span>
              </div>
              
              <ul className="plan-features">
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Unlimited Free Deliveries</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Top-Priority "Hot griddle" Dispatch</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Unlock Gourmet & Fusion Menu</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Micro-LIDAR Precision Balcony Drop</li>
                <li className="unlocked"><CheckCircle2 style={{ width: '18px', height: '18px' }} /> Gold-insulated returnable thermal pods</li>
              </ul>
              
              <button className="btn btn-primary" onClick={openOrderModal}>Join The Club</button>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
           FOOTER
           ========================================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo">
                <Compass className="logo-icon" />
                <div className="logo-text">Air<span>Dosa</span></div>
              </a>
              <p className="footer-desc">
                Bringing automated cloud-cooking and high-precision drone technology together to deliver the freshest hot breakfast across modern metropolitan India.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-btn" aria-label="Twitter"><Twitter /></a>
                <a href="#" className="social-btn" aria-label="Instagram"><Instagram /></a>
                <a href="#" className="social-btn" aria-label="Linkedin"><Linkedin /></a>
              </div>
            </div>
            
            <div className="footer-links-col">
              <h3>Launch Areas</h3>
              <ul className="footer-links">
                <li><a href="#">Indiranagar, BLR</a></li>
                <li><a href="#">HSR Layout, BLR</a></li>
                <li><a href="#">Koramangala, BLR</a></li>
                <li><a href="#">Whitefield, BLR</a></li>
                <li><a href="#">Jayanagar, BLR</a></li>
              </ul>
            </div>
            
            <div className="footer-newsletter">
              <h3>Stay Updated</h3>
              <p>Get notified when our drone service takes flight in your neighborhood.</p>
              <form className="newsletter-form" id="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  id="newsletter-email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" class="btn btn-primary">Notify Me</button>
              </form>
              <div className="newsletter-success" id="newsletter-success-msg" style={{ display: newsletterSuccess ? 'flex' : 'none' }}>
                <CheckCircle2 style={{ width: '16px', height: '16px' }} /> Newsletter subscribed successfully!
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 AirDosa Labs Technologies Private Limited. All rights reserved.</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              Made with <Heart style={{ color: 'var(--accent-saffron)', width: '14px', height: '14px', fill: 'var(--accent-saffron)' }} /> in India
            </p>
          </div>
        </div>
      </footer>

      {/* ==========================================
           FLOATING ACTION BUTTON
           ========================================== */}
      <button className="floating-cta" onClick={openOrderModal} aria-label="Order Now Floating Button">
        <div className="floating-cta-pulse"></div>
        <Compass style={{ animation: 'spin-slow 8s linear infinite' }} />
        <span>Order Now</span>
      </button>

      {/* ==========================================
           ORDER POPUP MODAL
           ========================================== */}
      <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`} id="order-modal" onClick={closeOrderModal}>
        <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '3rem 2rem', position: 'relative' }}>
          <button className="close-btn" onClick={closeOrderModal} aria-label="Close modal">
            <X />
          </button>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Launch An AirDosa Flight</h2>
            <p style={{ color: 'var(--text-gray-400)', fontSize: '0.95rem' }}>Configure your drone and witness flight telemetry directly inside our interactive map simulator below.</p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255, 107, 0, 0.05)', padding: '1rem 1.5rem', borderRadius: '16px', border: '1px solid rgba(255, 107, 0, 0.15)', width: '100%' }}>
              <Info style={{ color: 'var(--accent-saffron)', flexShrink: 0 }} />
              <p style={{ fontSize: '0.9rem', color: 'var(--text-gray-300)', lineHeight: '1.4' }}>
                We are currently running drone test grids in Indiranagar & Koramangala. Use our live interactive flight simulator in the next section to trigger a delivery demonstration.
              </p>
            </div>
            
            <button className="btn btn-primary" onClick={scrollAndSimulate} style={{ width: '100%' }}>
              Go to Flight Simulator <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
