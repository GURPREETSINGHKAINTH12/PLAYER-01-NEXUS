import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Menu,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { lazy, Suspense } from 'react';
const NexusWorld = lazy(() => import("./components/NexusWorld"));
import './App.css'

const navigation = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'MISSIONS', href: '#missions' },
  { label: 'CONTACT', href: '#contact' },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/GURPREETSINGHKAINTH12',
    icon: Code2,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gurpreet-singh-kainth-gsk17/',
    icon: ExternalLink,
  },
]

function DeferredNexusWorld() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const target = sectionRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '500px 0px' }
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="nexus-deferred"
      id="missions"
      ref={sectionRef}
    >
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className="nexus-loading" aria-live="polite">
              INITIALIZING NEXUS WORLD...
            </div>
          }
        >
          <NexusWorld />
        </Suspense>
      ) : (
        <div className="nexus-loading" aria-live="polite">
          NEXUS WORLD STANDING BY...
        </div>
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="nexus-shell" id="home">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="background-grid" />
      <div className="scanline-overlay" />

      <header className="topbar">
        <a
          href="#home"
          className="brand"
          aria-label="NEXUS home"
          onClick={closeMenu}
        >
          <span className="brand-symbol">
            <span />
            <span />
            <span />
          </span>

          <span className="brand-name">
            NEXUS<span className="brand-period">.</span>
          </span>
        </a>

        <nav className={`navigation ${menuOpen ? 'navigation-open' : ''}`}>
          {navigation.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={index === 0 ? 'nav-link active' : 'nav-link'}
              onClick={closeMenu}
            >
              <span className="nav-index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <div className="system-status">
            <span className="status-dot" />
            SYSTEM ONLINE
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow-line" />
            <span>WELCOME TO MY DIGITAL UNIVERSE</span>
            <Sparkles size={14} />
          </motion.div>

          <motion.div
            className="player-label"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <span className="player-label-icon">
              <Zap size={13} />
            </span>
            PLAYER 01 <span className="label-divider">/</span> DEVELOPER PROFILE
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            GURPREET
            <br />
            <span className="title-gradient">SINGH KAINTH</span>
            <span className="title-period">.</span>
          </motion.h1>

          <motion.div
            className="role-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
          >
            <span className="role-bracket">{'<'}</span>
            ASPIRING AI DEVELOPER
            <span className="role-cursor" />
            <span className="role-bracket">{'/>'}</span>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            Exploring the intersection of code, intelligence and imagination.
            Building ideas into experiences, one line of code at a time.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <a className="primary-button" href="#missions">
              EXPLORE MY WORLD
              <ArrowRight size={17} />
            </a>

            <a className="secondary-button" href="#about">
              <Terminal size={16} />
              CHARACTER INFO
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <span className="social-caption">FIND ME ON</span>

            {socialLinks.map((social) => {
              const Icon = social.icon

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="social-link"
                >
                  <Icon size={17} />
                </a>
              )
            })}

            <a
              href="https://leetcode.com/u/Gurpreet_Singh_Kainth/"
              target="_blank"
              rel="noreferrer"
              className="leetcode-link"
            >
              LEETCODE <ArrowUpRight size={12} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 1.1 }}
        >
          <div className="visual-top-label">
            <span>FIG. 001</span>
            <span>NEURAL INTERFACE</span>
          </div>

          <div className="orbital-system">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-middle" />
            <div className="orbit orbit-inner" />

            <div className="orbit-node node-one" />
            <div className="orbit-node node-two" />
            <div className="orbit-node node-three" />

            <div className="core-glow" />

            <div className="core">
              <div className="core-inner">
                <span className="core-symbol">G</span>
                <span className="core-subtitle">GSK</span>
              </div>
            </div>

            <div className="core-crosshair crosshair-one" />
            <div className="core-crosshair crosshair-two" />
          </div>

          <div className="visual-side-label side-left">CREATIVITY / LOGIC</div>
          <div className="visual-side-label side-right">HUMAN / MACHINE</div>

          <div className="visual-bottom-label">
            <div className="visual-coordinate">
              <span>COORDINATES</span>
              <strong>DIGITAL SPACE</strong>
            </div>
            <div className="visual-coordinate">
              <span>IDENTITY</span>
              <strong>GSK_001</strong>
            </div>
          </div>
        </motion.div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>04</span>
        </div>
      </section>

      <section className="status-strip" id="about">
        <div className="strip-item">
          <span className="strip-icon"><Code2 size={17} /></span>
          <div>
            <span className="strip-label">CURRENT CLASS</span>
            <strong>COMPUTER SCIENCE ENGINEER</strong>
          </div>
        </div>

        <div className="strip-item">
          <span className="strip-icon"><Sparkles size={17} /></span>
          <div>
            <span className="strip-label">SPECIALIZATION</span>
            <strong>AI & EMERGING TECHNOLOGY</strong>
          </div>
        </div>

        <div className="strip-item">
          <span className="strip-icon"><Zap size={17} /></span>
          <div>
            <span className="strip-label">CURRENT QUEST</span>
            <strong>BUILD. LEARN. INNOVATE.</strong>
          </div>
        </div>

        <a href="#missions" className="strip-explore">
          DISCOVER MORE <ArrowDown size={15} />
        </a>
      </section>

      <DeferredNexusWorld />

      <footer className="footer" id="contact">
        <div>
          <span className="footer-brand">NEXUS<span>.</span></span>
          <p>Where imagination gains its reality.</p>
        </div>

        <span className="footer-credit">
          DESIGNED & DEVELOPED BY GSK © 2026
        </span>

        <a href="mailto:gurpreet@example.com" className="footer-contact">
          INITIATE CONTACT <ArrowUpRight size={14} />
        </a>
      </footer>
    </main>
  )
}

export default App