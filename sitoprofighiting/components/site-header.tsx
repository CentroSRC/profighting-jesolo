'use client'

import { ArrowDown, ArrowUpRight, Menu } from 'lucide-react'

const links = [
  ['Obiettivi', '#obiettivi'],
  ['Corsi', '#corsi'],
  ['Maestri', '#maestri'],
  ['Galleria', '#galleria'],
  ['Storia', '#storia'],
  ['Contatti', '#contatti'],
]

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="PRO Fighting Jesolo, torna all'inizio">
      <img
        src="/logo.webp"
        alt="Logo PRO Fighting Jesolo"
        className="brand-logo-img"
      />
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
  return (
    <section className="hero" id="top">
      <img
        className="hero-image"
        src="/area-combat-sparring.webp"
        alt="Atleti di PRO Fighting Jesolo durante l'allenamento tecnico sul tatami"
      />
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <div className="hero-copy hero-animate">
          <p className="eyebrow light">
            <span className="red-line" />
            JESOLO · SPORT DA COMBATTIMENTO &amp; ALLENAMENTO AL FEMMINILE
          </p>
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
            01 <i /> 08
          </span>
        </div>
      </div>
    </section>
  )
}
