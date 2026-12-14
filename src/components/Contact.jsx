import { site } from '../data/site.js'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <h2 className="reveal">Commissions <em>&amp; enquiries</em></h2>
      <p>
        I’m always glad to take on new commissions — portraits of people and their animals, still lifes and murals,
        painted from life or from your photographs. For commissions, purchases or any other enquiries, write to me.
      </p>
      <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
      <p className="contact-sub">
        {site.location} · <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
      </p>
    </section>
  )
}
