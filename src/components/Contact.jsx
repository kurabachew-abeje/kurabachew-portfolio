import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const email = 'kuruabeje7@gmail.com'
const formEndpoint = 'https://formspree.io/f/mgaynebe'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()

    const formElement = event.currentTarget
    setStatus('sending')

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: new FormData(formElement),
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        formElement.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="section-block page-width"
      aria-labelledby="contact-title"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Get in touch"
          title="Let’s start a conversation."
          titleId="contact-title"
          note="For internship opportunities, collaboration, or a thoughtful hello."
        />
      </Reveal>

      <div className="contact-grid">
        <Reveal className="contact-details">
          <h3>
            I’m open to learning with a team and contributing to meaningful
            software work.
          </h3>

          <p>Send a note and I’ll be glad to hear from you.</p>

          <a
            className="contact-email"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon"><Mail size={17} /></span>
            <span><small>EMAIL</small>{email}</span>
            <ArrowUpRight size={17} className="contact-arrow" />
          </a>

          <a className="contact-email" href="tel:+251906690766">
            <span className="contact-icon"><Phone size={17} /></span>
            <span><small>PHONE</small>+251 906 690 766</span>
            <ArrowUpRight size={17} className="contact-arrow" />
          </a>

          <a
            className="contact-email"
            href="https://t.me/Babiii_15"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon"><Send size={17} /></span>
            <span><small>TELEGRAM</small>@Babiii_15</span>
            <ArrowUpRight size={17} className="contact-arrow" />
          </a>

          <div className="contact-location">
            <span className="contact-icon"><MapPin size={17} /></span>
            <span><small>LOCATION</small>Debre Markos, Ethiopia</span>
          </div>

          <div className="contact-social-row">
            <a
              href="https://github.com/kurabachew-abeje"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} /> GitHub <ArrowUpRight size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/sagg-boy-753712456/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>

        <Reveal className="contact-form-card" delay={0.1}>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Name
                <input
                  autoComplete="name"
                  name="name"
                  required
                  placeholder="Your name"
                />
              </label>

              <label>
                Email
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label>
              Subject
              <input
                name="subject"
                required
                placeholder="What would you like to discuss?"
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                required
                rows="5"
                placeholder="Write your message here…"
              />
            </label>

            <button
              className="button button-primary form-submit"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
              <Send size={16} aria-hidden="true" />
            </button>

            <p className="form-note" role="status" aria-live="polite">
              {status === 'success' &&
                'Your message was sent successfully! Thank you for contacting me.'}

              {status === 'error' &&
                'Sorry, your message could not be sent. Please try again or email me directly.'}

              {status === 'sending' &&
                'Sending your message. Please wait...'}

              {status === 'idle' &&
                'Your message will be delivered directly to my email.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}