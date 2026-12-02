'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, MessageCircle, Phone, Plus } from 'lucide-react'
import { Brand } from './site-header'
import { ContactForm } from './contact-form'
import { Reveal } from './motion'

const goals = [
  {
    num: '01',
    title: 'Ricominciare',
    desc: 'Riprendi confidenza con il tuo corpo senza giudizio, al tuo ritmo.',
    suggestion: 'Consigliato: percorsi guidati a zero contatto o Area Donna con Silvia.',
  },
  {
    num: '02',
    title: 'Dimagrire',
    desc: 'Allenamenti efficaci e sostenibili per trasformare il fisico e scaricare lo stress.',
    suggestion: 'Consigliato: Extreme Circuit, Kettlebell o Woman Workout.',
  },
  {
    num: '03',
    title: 'Rafforzare',
    desc: 'Costruisci forza reale, postura solida e sicurezza mentale.',
    suggestion: 'Consigliato: Kettlebell, Wall Pilates o preparazione atletica con Roberto.',
  },
  {
    num: '04',
    title: 'Mantenere',
    desc: 'Costanza e tecnica curata per preservare la tua forma nel tempo.',
    suggestion: 'Consigliato: allenamenti settimanali costanti tra Area Combat e Benessere.',
  },
  {
    num: '05',
    title: 'Performance & Gare',
    desc: 'Preparazione atletica e tecnica di livello agonistico.',
    suggestion: 'Consigliato: Pugilato, Kickboxing, K1 e Muay Thai con Roberto.',
  },
]

const combat = [
  ['Pugilato', 'Dai 12 anni · amatoriale zero contatto o agonismo'],
  ['Kickboxing, K1 & Muay Thai', 'Tecnica pura e preparazione atletica'],
  ['Kickboxing Bambini', '6–12 anni · rispetto, coordinazione e crescita'],
  ['Extreme Circuit', 'Allenamento funzionale ad alta intensità'],
]

const wellness = [
  ['Kettlebell', 'Forza, tono e postura'],
  ['Wall Pilates', 'Controllo, mobilità e benessere'],
  ['Woman Workout', 'La sinergia tra Kettlebell e Wall Pilates'],
  ['Personal Training', 'Percorsi individuali cuciti su misura'],
]

function Label({ children, number }: { children: React.ReactNode; number: string }) {
  return (
    <p className="section-label">
      <span>{number} /</span> {children}
    </p>
  )
}

export function Goals() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)
  const activeGoal = goals.find((g) => g.num === selectedGoal)

  return (
    <section className="goals section-pad" id="obiettivi">
      <div className="wrap">
        <Reveal>
          <div className="section-heading goal-heading">
            <div>
              <Label number="01">IL TUO PERCORSO</Label>
              <h2>
                Qual è il tuo
                <br />
                <em>obiettivo?</em>
              </h2>
            </div>
            <p>
              Ogni percorso inizia da una scelta.
              <br />
              Noi siamo qui per fare il resto, insieme.
            </p>
          </div>
        </Reveal>

        <div className="goals-grid">
          {goals.map((goal, idx) => {
            const isSelected = selectedGoal === goal.num
            return (
              <Reveal key={goal.num} delay={idx * 70}>
                <article
                  className={`goal-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedGoal(isSelected ? null : goal.num)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedGoal(isSelected ? null : goal.num)
                    }
                  }}
                >
                  <span className="goal-number">{goal.num} /</span>
                  <div>
                    <h3>{goal.title}</h3>
                    <p>{goal.desc}</p>
                  </div>
                  <ArrowUpRight className="goal-arrow" size={19} />
                </article>
              </Reveal>
            )
          })}
        </div>

        {activeGoal && (
          <div className="goal-recommendation" role="status">
            <span>
              <strong>{activeGoal.title}:</strong> {activeGoal.suggestion}
            </span>
            <a href="#contatti" className="text-link">
              Prenota una prova <ArrowRight size={16} />
            </a>
          </div>
        )}

        <div className="goals-foot">
          <span>UN POSTO PER TUTTI. UN PERCORSO PER TE.</span>
          <a href="#corsi">
            Trova il tuo corso <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function CourseList({ items }: { items: string[][] }) {
  return (
    <div className="course-list">
      {items.map(([name, desc]) => (
        <div className="course-row" key={name}>
          <div>
            <h4>{name}</h4>
            <p>{desc}</p>
          </div>
          <ArrowUpRight size={18} />
        </div>
      ))}
    </div>
  )
}

export function Courses() {
  const [filter, setFilter] = useState<'all' | 'combat' | 'wellness'>('all')

  return (
    <section className="courses section-pad" id="corsi">
      <div className="wrap">
        <Reveal>
          <div className="section-heading courses-heading">
            <div>
              <Label number="02">ALLENATI CON NOI</Label>
              <h2>
                Due anime.
                <br />
                <em>Un&apos;unica forza.</em>
              </h2>
            </div>
            <p>
              Trova il tuo spazio, scopri il tuo potenziale.
              <br />
              Il percorso giusto comincia da qui.
            </p>
          </div>
        </Reveal>

        <div className="course-filters" role="tablist" aria-label="Filtra aree corsi">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`filter-btn ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tutti i percorsi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'combat'}
            className={`filter-btn ${filter === 'combat' ? 'is-active' : ''}`}
            onClick={() => setFilter('combat')}
          >
            Combat, Funzionale &amp; Kids
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'wellness'}
            className={`filter-btn ${filter === 'wellness' ? 'is-active' : ''}`}
            onClick={() => setFilter('wellness')}
          >
            Donna &amp; Benessere
          </button>
        </div>

        <div className="course-panels">
          {(filter === 'all' || filter === 'combat') && (
            <Reveal>
              <article className="course-panel combat">
                <div className="course-image">
                  <img
                    src="/maestro-roberto-kids.webp"
                    alt="Allenamento di kickboxing e tecnica con Roberto e ragazzi in palestra"
                    loading="lazy"
                  />
                  <div className="photo-overlay" />
                  <span className="photo-number">01 / COMBAT</span>
                  <div className="image-title">
                    <span>CON ROBERTO</span>
                    <h3>
                      Combat, funzionale
                      <br />
                      &amp; kids<span>.</span>
                    </h3>
                  </div>
                </div>
                <div className="course-content">
                  <div className="course-intro">
                    <p>TECNICA, CARATTERE, RISPETTO.</p>
                    <ArrowDown size={18} />
                  </div>
                  <CourseList items={combat} />
                  <a href="#contatti" className="text-link">
                    Parla con Roberto <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          )}

          {(filter === 'all' || filter === 'wellness') && (
            <Reveal delay={100}>
              <article className="course-panel wellness">
                <div className="course-image">
                  <img
                    src="/area-donna-pilates.webp"
                    alt="Sessione di allenamento femminile sul tappetino con Silvia"
                    loading="lazy"
                  />
                  <div className="photo-overlay" />
                  <span className="photo-number">02 / BENESSERE</span>
                  <div className="image-title">
                    <span>CON SILVIA</span>
                    <h3>
                      Donna
                      <br />
                      &amp; benessere<span>.</span>
                    </h3>
                  </div>
                </div>
                <div className="course-content">
                  <div className="course-intro">
                    <p>IL TUO TEMPO. LA TUA FORZA.</p>
                    <ArrowDown size={18} />
                  </div>
                  <CourseList items={wellness} />
                  <a href="#contatti" className="text-link">
                    Parla con Silvia <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

export function Trainers() {
  return (
    <section className="trainers section-pad" id="maestri">
      <div className="wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <Label number="03">LE PERSONE, PRIMA DI TUTTO</Label>
              <h2>
                Passione che
                <br />
                <em>fa la differenza.</em>
              </h2>
            </div>
            <p>
              Esperienza, ascolto e presenza.
              <br />
              Ogni giorno, al tuo fianco.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <article className="trainer">
            <div className="trainer-photo">
              <img
                src="/roberto.webp"
                alt="Roberto, maestro Area Combat, Funzionale e Kids di PRO Fighting Jesolo"
                loading="lazy"
              />
              <span>01 / COMBAT COACH · ROBERTO</span>
            </div>
            <div className="trainer-copy">
              <p className="mini-label">MAESTRO · AREA COMBAT</p>
              <h3>
                Roberto<span>.</span>
              </h3>
              <p className="trainer-quote">“La mia missione non è insegnare a fare la lotta, ma forgiare persone.”</p>
              <p>
                Oltre trent&apos;anni di esperienza, più di 100 agonisti portati sul ring e l&apos;organizzazione di 30 manifestazioni internazionali di sport da combattimento fanno di me un punto di riferimento sul litorale jesolano per Pugilato, Kickboxing, K1 e Muay Thai.
              </p>
              <p>
                Offro a tutti la stessa rigorosa preparazione tecnica e atletica dei professionisti, con un confine netto: zero contatto fisico per chi cerca benessere, forma e difesa personale. La violenza nella mia palestra non esiste: esiste solo la nobiltà di una disciplina pulita e vera, che dedico con lo stesso rigore anche ai bambini.
              </p>
              <div className="stats">
                <div>
                  <strong>
                    30<span>+</span>
                  </strong>
                  <small>
                    Anni di
                    <br />
                    esperienza
                  </small>
                </div>
                <div>
                  <strong>
                    100<span>+</span>
                  </strong>
                  <small>
                    Agonisti
                    <br />
                    sul ring
                  </small>
                </div>
                <div>
                  <strong>30</strong>
                  <small>
                    Eventi
                    <br />
                    internazionali
                  </small>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={100}>
          <article className="trainer trainer-reverse">
            <div className="trainer-photo">
              <img
                src="/silvia.webp"
                alt="Silvia, coach Area Donna, Kettlebell e Wall Pilates di PRO Fighting Jesolo"
                loading="lazy"
              />
              <span>02 / WELLNESS COACH · SILVIA</span>
            </div>
            <div className="trainer-copy">
              <p className="mini-label">COACH · AREA DONNA</p>
              <h3>
                Silvia<span>.</span>
              </h3>
              <p className="trainer-quote">“Dedicarsi del tempo è il più grande atto d&apos;amore che puoi farti.”</p>
              <p>
                Allenare le donne è da vent&apos;anni la mia vocazione: insegno Kettlebell, Wall Pilates e Woman Workout per offrire attività atletiche mirate che trasformano corpo e mente.
              </p>
              <p>
                So quanto sia difficile ritagliarsi del tempo tra lavoro, casa e famiglia. Con me non ti sentirai mai un numero né sarai mai abbandonata a te stessa: la mia attenzione è totale e costante. Ti insegno a superare la paura della fatica, scaricare lo stress e lavorare sul tuo benessere. Perché dedicarsi almeno un&apos;ora a settimana non è un lusso: è il più grande atto d&apos;amore che puoi farti.
              </p>
              <div className="stats">
                <div>
                  <strong>20</strong>
                  <small>
                    Anni dedicati all&apos;allenamento
                    <br />
                    al femminile
                  </small>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

const gallery = [
  ['Tecnica', '/galleria-kick-tecnica.webp', 'Tecnica di calcio laterale con protezioni sul tatami'],
  ['Disciplina', '/galleria-forza-bilanciere.webp', 'Lavoro con bilanciere e preparazione atletica in palestra'],
  ['Allenamento donna', '/area-donna-kettlebell.webp', 'Gruppo femminile in allenamento con kettlebell'],
  ['Energia', '/area-combat-sparring.webp', 'Sessione tecnica e lavoro di coppia in palestra'],
  ['Benessere', '/galleria-donna-manubri.webp', 'Allenamento di tonificazione e postura con manubri'],
]

export function Gallery() {
  return (
    <section className="gallery section-pad" id="galleria">
      <div className="wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <Label number="04">LA NOSTRA ENERGIA</Label>
              <h2>
                Dentro la
                <br />
                <em>palestra.</em>
              </h2>
            </div>
            <p>
              Persone vere, obiettivi diversi.
              <br />
              La stessa voglia di mettersi in gioco.
            </p>
          </div>
        </Reveal>

        <div className="gallery-grid">
          {gallery.map(([label, src, alt], i) => (
            <Reveal key={label} delay={i * 65}>
              <figure className={`gallery-item gallery-${i + 1}`}>
                <img src={src} alt={alt} loading="lazy" />
                <figcaption>
                  <span>
                    0{i + 1} / {label}
                  </span>
                  <ArrowUpRight size={17} />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section className="story section-pad" id="storia">
      <Reveal>
        <div className="story-inner">
          <Label number="05">LE NOSTRE RADICI</Label>
          <img
            src="/logo.webp"
            alt="Logo storico di PRO Fighting Jesolo in memoria di Federico Martini"
            className="story-logo-img"
            loading="lazy"
          />
          <h2>
            Un simbolo,
            <br />
            <em>un&apos;eredità.</em>
          </h2>
          <p>
            Questo marchio nasce in onore di Federico Martini. Dopo la sua scomparsa, il suo logo è stato raccolto e portato avanti con orgoglio dando vita a più sedi unite dagli stessi valori: benessere psico-fisico, consapevolezza dell&apos;esercizio fisico e massima serietà professionale.
          </p>
          <span className="story-signature">IN MEMORIA DI FEDERICO MARTINI</span>
        </div>
      </Reveal>
    </section>
  )
}

const faqs = [
  [
    'Non ho mai fatto sport da combattimento e non voglio prendere colpi: posso iscrivermi?',
    'Certo. Il percorso amatoriale è a zero contatto: potrai imparare tecnica e allenarti con serietà, senza prendere colpi e rispettando i tuoi obiettivi.',
  ],
  [
    'Sono fuori forma o fermo da anni, riuscirò a seguire le lezioni?',
    'Assolutamente sì. Ogni percorso parte dal tuo livello e viene adattato alle tue esigenze, per ritrovare forma e fiducia un passo alla volta.',
  ],
  [
    'Il corso di Kickboxing per bambini (6–12 anni) è sicuro?',
    'Sì. Le attività sono pensate per la loro età e si concentrano su coordinazione, rispetto delle regole e crescita, sotto la guida attenta di Roberto.',
  ],
  [
    'Come posso prenotare una lezione di prova?',
    'Contatta direttamente Roberto o Silvia tramite telefono o WhatsApp, oppure scrivici usando il modulo qui sotto. Ti aiuteremo a trovare il percorso più adatto.',
  ],
]

export function Faq() {
  return (
    <section className="faq section-pad">
      <div className="wrap faq-layout">
        <Reveal>
          <div>
            <Label number="06">SIAMO QUI PER TE</Label>
            <h2>
              Hai delle
              <br />
              <em>domande?</em>
            </h2>
            <p>Il primo passo è sempre quello più importante. Trovi qui qualche risposta per iniziare.</p>
            <a href="#contatti" className="text-link">
              Scrivici direttamente <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 60}>
              <details className="faq-item">
                <summary>
                  <span className="faq-num">0{i + 1}</span>
                  <span>{q}</span>
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact section-pad" id="contatti">
      <div className="wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <Label number="07">IL PRIMO PASSO È QUI</Label>
              <h2>
                Cominciamo
                <br />
                <em>insieme.</em>
              </h2>
            </div>
            <p>
              Una domanda, una prova, un nuovo obiettivo.
              <br />
              Siamo pronti ad ascoltarti.
            </p>
          </div>
        </Reveal>
        <div className="contact-grid">
          <div className="contact-cards">
            <Reveal>
              <ContactCard
                name="Roberto"
                area="AREA COMBAT, EXTREME CIRCUIT & BAMBINI"
                phone="+39 328 635 5987"
                number="393286355987"
              />
            </Reveal>
            <Reveal delay={90}>
              <ContactCard
                name="Silvia"
                area="AREA DONNA, KETTLEBELL & WALL PILATES"
                phone="+39 329 980 9774"
                number="393299809774"
              />
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactCard({
  name,
  area,
  phone,
  number,
}: {
  name: string
  area: string
  phone: string
  number: string
}) {
  return (
    <article className="contact-card">
      <p>{area}</p>
      <h3>
        {name}
        <span>.</span>
      </h3>
      <a className="phone-number" href={`tel:+${number}`}>
        {phone}
      </a>
      <div className="contact-actions">
        <a href={`tel:+${number}`}>
          <Phone size={15} /> Chiama
        </a>
        <a href={`https://wa.me/${number}`} target="_blank" rel="noreferrer">
          <MessageCircle size={15} /> WhatsApp <ArrowUpRight size={14} />
        </a>
      </div>
    </article>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              La forza di essere te stesso.
              <br />
              Dal primo passo, insieme.
            </p>
          </div>
          <div>
            <h4>CONTATTI</h4>
            <a href="mailto:profightingjesolo@yahoo.it">profightingjesolo@yahoo.it</a>
            <a href="tel:+393286355987">Roberto · +39 328 635 5987</a>
            <a href="tel:+393299809774">Silvia · +39 329 980 9774</a>
            <p>Jesolo, Venezia · Italia</p>
          </div>
          <div className="footer-top">
            <a href="#top">
              Torna su <ArrowUp size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PRO FIGHTING JESOLO</span>
          <span>DISCIPLINA. RISPETTO. CRESCITA.</span>
          <span>REALIZZATO DA CENTRO S.R.C.</span>
        </div>
      </div>
    </footer>
  )
}
