'use client'

import { ArrowUpRight, Check } from 'lucide-react'
import type { FormEvent } from 'react'

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `Nome: ${data.get('Nome')}\nContatto: ${data.get('Contatto')}\nCorso di interesse: ${data.get('Corso di interesse')}\n\nMessaggio:\n${data.get('Messaggio')}`
    window.location.href = `mailto:profightingjesolo@yahoo.it?subject=${encodeURIComponent('Richiesta informazioni - PRO Fighting Jesolo')}&body=${encodeURIComponent(body)}`
  }
  return <form className="contact-form" onSubmit={handleSubmit}><div className="form-title"><div><p className="mini-label">PREFERISCI SCRIVERCI?</p><h3>Mandaci un messaggio<span>.</span></h3></div><ArrowUpRight size={25}/></div><div className="form-row"><label>Nome<input name="Nome" placeholder="Il tuo nome" required /></label><label>Telefono / Email<input name="Contatto" placeholder="Come possiamo contattarti?" required /></label></div><label>Corso di interesse<select name="Corso di interesse" defaultValue="" required><option value="" disabled>Seleziona un corso</option>{['Pugilato','Kickboxing, K1 & Muay Thai','Kickboxing Bambini','Extreme Circuit','Kettlebell','Wall Pilates','Woman Workout','Personal Training','Non so ancora'].map(c => <option key={c}>{c}</option>)}</select></label><label>Messaggio<textarea name="Messaggio" placeholder="Raccontaci qualcosa di te..." rows={3} required /></label><button type="submit" className="button button-red">Prepara il messaggio <ArrowUpRight size={17}/></button><p className="form-note"><Check size={14}/> Si aprirà la tua app email per inviare il messaggio.</p></form>
}
