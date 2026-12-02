'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Menu } from 'lucide-react'

const links = [
  ['Obiettivi', '#obiettivi'],
  ['Corsi', '#corsi'],
  ['Maestri', '#maestri'],
  ['Galleria', '#galleria'],
  ['Storia', '#storia'],
  ['Contatti', '#contatti'],
]

const heroSlides = [
  {
    src: '/area-combat-sparring.webp',
    alt: 'Atleti di PRO Fighting Jesolo durante il lavoro tecnico con i guantoni',
    tag: 'AREA COMBAT · PUGILATO, KICKBOXING, K1 & MUAY THAI',
  },
  {
    src: '/maestro-roberto-kids.webp',
    alt: 'Allenamento tecnico e crescita con colpitori in palestra',
    tag: 'FUNZIONALE & KIDS · DISCIPLINA E CRESCITA',
  },
  {
    src: '/area-donna-pilates.webp',
    alt: 'Sessione di allenamento femminile sui tappetini con Silvia',
    tag: 'AREA DONNA · WALL PILATES, KETTLEBELL & WOMAN WORKOUT',
  },
]

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="PRO Fighting Jesolo, torna all'inizio">
      <span className="brand-logo-badge">
        <img src="/logo.webp" alt="Logo PRO Fighting Jesolo" />
      </span>
      <span className="brand-name">
        PRO FIGHTING<small>JESOLO</small>
      </span>
    </a>
  )
}

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigazione principale">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contatti">
          Prenota una prova <ArrowUpRight size={16} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Apri il menu">
            <Menu size={24} />
          </summary>
          <nav
            aria-label="Navigazione mobile"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a')) {
                event.currentTarget.closest('details')?.removeAttribute('open')
              }
            }}
          >
            {links.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
            <a href="#contatti">Prenota una prova ↗</a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [])

  function prevSlide() {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  function nextSlide() {
    setCurrent((prev) => (prev + 1) % heroSlides.length)
  }

  const activeSlide = heroSlides[current]

  return (
    <section className="hero" id="top">
      <div className="hero-slideshow" aria-hidden="true">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.src}
            className={`hero-slide ${idx === current ? 'is-active' : ''}`}
          >
            <img src={slide.src} alt={slide.alt} />
          </div>
        ))}
      </div>
      <div className="hero-shade" />

      <div className="hero-content wrap">
        <div className="hero-copy hero-animate">
          <div className="hero-top-strip">
            <p className="eyebrow light">
              <span className="red-line" />
              JESOLO · SPORT DA COMBATTIMENTO &amp; ALLENAMENTO AL FEMMINILE
            </p>

            <div className="slide-controls" aria-label="Controlli immagini in evidenza">
              <span className="slide-caption-tag">{activeSlide.tag}</span>
              <button
                type="button"
                className="slide-btn"
                onClick={prevSlide}
                aria-label="Immagine precedente"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="slide-dots">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    className={`slide-dot ${idx === current ? 'is-active' : ''}`}
                    onClick={() => setCurrent(idx)}
                    aria-label={`Vai alla foto ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                className="slide-btn"
                onClick={nextSlide}
                aria-label="Immagine successiva"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <h1>
            Non insegniamo
            <br />a lottare.
            <br />
            <em>Forgiamo persone.</em>
          </h1>

          <p className="hero-description">
            Oltre 30 anni di esperienza tra Pugilato, Kickboxing, allenamento funzionale e percorsi dedicati al femminile. Zero violenza, massima professionalità.
          </p>

          <div className="hero-actions">
            <a className="button button-red" href="#corsi">
              Scopri i corsi <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="#contatti">
              Prenota una prova <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <a href="#obiettivi" className="scroll-cue">
            <span>
              <ArrowDown size={15} />
            </span>{' '}
            SCOPRI DI PIÙ
          </a>
          <p>DISCIPLINA. RISPETTO. CRESCITA.</p>
          <span className="hero-index">
            0{current + 1} <i /> 0{heroSlides.length}
          </span>
        </div>
      </div>
    </section>
  )
}
