import { useState } from 'react';
import { SITE } from '../data/portfolio.js';
import { ContactIcon, SendIcon } from './Icons.jsx';

export default function Contact({ onNotify }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim() || 'Portfolio Inquiry';
    const message = formState.message.trim();
    const body = `Hi Ankur,\n\n${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormState({ name: '', email: '', subject: '', message: '' });
    onNotify('Opening your email client to send your message...');
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left reveal">
            <p className="section-eyebrow">Get In Touch</p>
            <h2 className="section-heading">
              Let&apos;s Build Something
              <br />
              <span className="accent-text">Reliable Together.</span>
            </h2>
            <p className="contact-copy">
              Interested in backend engineering roles, scalable distributed systems, or collaborating on a product? Reach
              out anytime.
            </p>

            <div className="contact-info-row">
              <div className="contact-info-item">
                <span className="contact-icon">
                  <ContactIcon id="email" />
                </span>
                <div>
                  <div className="contact-meta-label">Email</div>
                  <div className="contact-meta-val">
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">
                  <ContactIcon id="phone" />
                </span>
                <div>
                  <div className="contact-meta-label">Phone</div>
                  <div className="contact-meta-val">
                    <a href={SITE.phoneHref}>{SITE.phone}</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-icon">
                  <ContactIcon id="location" />
                </span>
                <div>
                  <div className="contact-meta-label">Location</div>
                  <div className="contact-meta-val">{SITE.location}</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form-card glass-panel reveal" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <input
                className="field"
                type="text"
                name="name"
                placeholder="Your Name"
                value={formState.name}
                onChange={handleChange}
                required
              />
              <input
                className="field"
                type="email"
                name="email"
                placeholder="Your Email"
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>
            <input
              className="field"
              type="text"
              name="subject"
              placeholder="Subject"
              value={formState.subject}
              onChange={handleChange}
              required
            />
            <textarea
              className="field"
              name="message"
              placeholder="Your Message"
              value={formState.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn-submit">
              <span>Send Message</span>
              <SendIcon />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
