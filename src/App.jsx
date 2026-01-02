import { useState, useEffect, useRef } from 'react'
import './App.css'
import profileImage from './assets/proile.jpg'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [stats, setStats] = useState({ clients: 0, years: 0, success: 0 })
  const serviceCardsRef = useRef([])
  const statsRef = useRef(null)
  const sectionsRef = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Parallax effect for hero
      const hero = document.querySelector('.hero')
      if (hero) {
        const scrolled = window.pageYOffset
        hero.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    // Observe all sections
    const sections = document.querySelectorAll('section')
    sections.forEach((section) => {
      observer.observe(section)
    })

    // Observe service cards
    const serviceCards = document.querySelectorAll('.service-card')
    serviceCards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`
      observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate clients counter
            let clientsStart = 0
            const clientsTimer = setInterval(() => {
              clientsStart += 25
              if (clientsStart >= 500) {
                setStats((prev) => ({ ...prev, clients: 500 }))
                clearInterval(clientsTimer)
              } else {
                setStats((prev) => ({ ...prev, clients: clientsStart }))
              }
            }, 20)

            // Animate years counter
            setTimeout(() => {
              let yearsStart = 0
              const yearsTimer = setInterval(() => {
                yearsStart += 1
                if (yearsStart >= 15) {
                  setStats((prev) => ({ ...prev, years: 15 }))
                  clearInterval(yearsTimer)
                } else {
                  setStats((prev) => ({ ...prev, years: yearsStart }))
                }
              }, 100)
            }, 300)

            // Animate success counter
            setTimeout(() => {
              let successStart = 0
              const successTimer = setInterval(() => {
                successStart += 5
                if (successStart >= 100) {
                  setStats((prev) => ({ ...prev, success: 100 }))
                  clearInterval(successTimer)
                } else {
                  setStats((prev) => ({ ...prev, success: successStart }))
                }
              }, 30)
            }, 600)

            observer.disconnect()
          }
        })
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      serviceCardsRef.current.forEach((card) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = (y - centerY) / 15
        const rotateY = (centerX - x) / 15

        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`
        }
      })
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const services = [
    {
      icon: '📊',
      title: 'Tax Planning & Filing',
      description: 'Strategic tax planning to minimize liabilities and maximize savings. Timely filing of income tax returns for individuals, businesses, and corporations.'
    },
    {
      icon: '🔍',
      title: 'Auditing Services',
      description: 'Comprehensive statutory and internal audits ensuring full compliance with accounting standards and regulatory requirements.'
    },
    {
      icon: '💼',
      title: 'GST Services',
      description: 'Complete GST solutions including registration, monthly/quarterly filing, compliance management, and advisory services.'
    },
    {
      icon: '📈',
      title: 'Financial Consulting',
      description: 'Strategic financial planning, budgeting, forecasting, and advisory services to optimize your business performance and growth.'
    },
    {
      icon: '🏢',
      title: 'Company Registration',
      description: 'End-to-end assistance with company incorporation, LLP registration, partnership firms, and all business entity setups.'
    },
    {
      icon: '📋',
      title: 'Bookkeeping & Accounting',
      description: 'Professional bookkeeping services with accurate financial record maintenance, ledgers, and financial statement preparation.'
    },
    {
      icon: '⚖️',
      title: 'Compliance Services',
      description: 'Complete statutory compliance management including ROC filings, annual returns, and all regulatory requirements.'
    },
    {
      icon: '💰',
      title: 'Investment Advisory',
      description: 'Expert guidance on investment opportunities, portfolio management, wealth creation, and financial planning strategies.'
    }
  ]

  const handleFormSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    e.target.reset()
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <div className="profile-photo-container">
              <img
                src={profileImage}
                alt="Prasanna Kumar Reddy Bodireddi"
                className="profile-photo"
              />
            </div>
            <div className="logo-text-container">
              <span className="logo-text">Prasanna Kumar Reddy Bodireddi</span>
              <span className="logo-designation">Chartered Accountant</span>
            </div>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span>Chartered Accountant</span>
          </div>
          <h1 className="hero-title">
            <span className="name-highlight">Prasanna Kumar Reddy Bodireddi</span>
            <span className="hero-designation">Chartered Accountant</span>
            <span className="gradient-text">Expert Financial Solutions</span>
            <span className="subtitle">for Your Business Success</span>
          </h1>
          <p className="hero-description">
            Transform your financial challenges into opportunities. As your trusted CA partner,
            I deliver comprehensive accounting, taxation, and financial advisory services that
            drive growth and ensure compliance.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              <span>Get Free Consultation</span>
              <span className="btn-shine"></span>
            </a>
            <a href="#services" className="btn btn-secondary">Explore Services</a>
          </div>
          <div className="hero-stats" ref={statsRef}>
            <div className="stat-item">
              <div className="stat-number">{stats.clients}+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.years}+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.success}%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header about-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Your Trusted Financial Partner</h2>
            <p className="section-subtitle">
              Experienced Chartered Accountant dedicated to providing exceptional financial services
            </p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <div className="about-intro">
                <h3 className="about-name">Prasanna Kumar Reddy Bodireddi</h3>
                <p className="about-credentials">Chartered Accountant</p>
                <p className="about-sub-credentials">ICAI Certified | Financial Expert</p>
              </div>
              <p className="about-description">
                With over 15 years of experience as a qualified Chartered Accountant, I specialize
                in providing comprehensive financial solutions tailored to your unique business needs.
                My expertise spans across taxation, auditing, compliance, and strategic financial planning.
              </p>
              <p className="about-description">
                I am committed to delivering excellence and ensuring that your financial matters are
                handled with the utmost professionalism and attention to detail. Whether you're a
                startup looking to establish strong financial foundations or an established business
                seeking to optimize operations, I provide personalized services to help you achieve
                your financial goals.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>ICAI Certified Professional</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Expert in Tax & Compliance</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Client-Focused Approach</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Timely & Accurate Services</span>
                </div>
              </div>
            </div>
            <div className="about-visual">
              <div className="visual-card-3d">
                <div className="card-glow"></div>
                <div className="card-content">
                  <div className="about-profile-image-container">
                    <div className="profile-image-wrapper">
                      <img
                        src={profileImage}
                        alt="Prasanna Kumar Reddy Bodireddi - Chartered Accountant"
                        className="about-profile-image"
                      />
                    </div>
                    <div className="profile-image-glow"></div>
                  </div>
                  <h3>Professional Excellence</h3>
                  <p>Dedicated to delivering the highest standards of service with integrity and precision</p>
                  <div className="trust-badges">
                    <div className="badge">ICAI Member</div>
                    <div className="badge">15+ Years</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Services</span>
            <h2 className="section-title">Comprehensive CA Services</h2>
            <p className="section-subtitle">
              End-to-end financial solutions to support your business growth and ensure complete compliance
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card"
                ref={(el) => (serviceCardsRef.current[index] = el)}
                onMouseLeave={(e) => {
                  const card = e.currentTarget
                  card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
                }}
              >
                <div className="service-card-inner">
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-hover-effect"></div>
                  <div className="service-glow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container contact-container">
          <div className="section-header contact-header">
            <span className="section-tag">Contact</span>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-subtitle">
              Ready to transform your finances? Get in touch for a free consultation today
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-row">
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <h3>Email</h3>
                  <p>prasanna.bodireddi@ca.com</p>
                  <a href="mailto:prasanna.bodireddi@ca.com" className="contact-link">Send Email</a>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📱</div>
                  <h3>Phone</h3>
                  <p>+91 98765 43210</p>
                  <a href="tel:+919876543210" className="contact-link">Call Now</a>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Phone Number" />
                </div>
                <div className="form-group">
                  <textarea placeholder="Tell me about your requirements..." rows="5" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  <span>Send Message</span>
                  <span className="btn-shine"></span>
                </button>
              </form>
            </div>
            <div className="contact-address-card">
              <div className="contact-icon">📍</div>
              <h3>Office Address</h3>
              <p>123 Business Tower, 5th Floor<br />
                MG Road, Koramangala<br />
                Bangalore - 560095<br />
                Karnataka, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-icon">📊</span>
              <span className="logo-text">Prasanna Kumar Reddy Bodireddi</span>
              <span className="footer-designation">Chartered Accountant</span>
            </div>
            <p className="footer-text">
              © 2024 CA Prasanna Kumar Reddy Bodireddi. All rights reserved. | ICAI Certified
            </p>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
