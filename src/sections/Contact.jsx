/**
 * Contact: a short invitation plus a hairline contact index.
 * No icon boxes, no stacked cards.
 */
import { useState } from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import { useLang } from '../hooks/useLang';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CONTACT, whatsappLink } from '../data/contact';

export default function Contact() {
  const { lang } = useLang();
  const isId = lang === 'id';
  const leadRef = useScrollReveal({ rootMargin: '0px 0px -30px 0px' });
  const listRef = useScrollReveal({ rootMargin: '0px 0px -20px 0px' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const waLink = whatsappLink(
    isId
      ? 'Halo Gungde, saya tertarik mendiskusikan proyek website.'
      : 'Hello Gungde, I would like to discuss a website project.'
  );

  const socials = [
    { label: 'GitHub', href: CONTACT.github, icon: 'fa-brands fa-github' },
    { label: 'LinkedIn', href: CONTACT.linkedin, icon: 'fa-brands fa-linkedin' },
    { label: 'Instagram', href: CONTACT.instagram, icon: 'fa-brands fa-instagram' },
  ];

  return (
    <section id="contact" className="section-padding" aria-label="Contact">
      <div className="container-main">
        <SectionTitle
          index="05"
          label={isId ? 'Kontak' : 'Contact'}
          title={isId ? 'Mari bicara.' : "Let's talk."}
          subtitle={isId
            ? 'Ceritakan kebutuhan Anda. Saya biasanya membalas dalam satu hari kerja.'
            : 'Tell me what you need. I usually reply within one business day.'}
        />

        <div className="contact-grid">
          <div ref={leadRef} className="sr-fade-up contact-lead">
            <p className="contact-lead__text">
              {isId
                ? 'Punya rencana website, sistem, atau aplikasi? Saya siap membantu merancang dan membangunnya dengan rapi.'
                : 'Planning a website, system, or app? I can help scope, design, and build it properly.'}
            </p>

            <div className="contact-actions">
              <Button variant="primary" href={waLink} target="_blank" rel="noopener noreferrer">
                <Icon className="fa-brands fa-whatsapp" aria-hidden="true" />
                <span>{isId ? 'Chat WhatsApp' : 'Chat on WhatsApp'}</span>
              </Button>

              <a className="contact-inline-link" href={`mailto:${CONTACT.email}`}>
                {isId ? 'Kirim email' : 'Send an email'}
                <Icon className="fa-solid fa-arrow-up-right" aria-hidden="true" />
              </a>
            </div>

            <p className="contact-lead__note">
              <Icon className="fa-regular fa-clock" aria-hidden="true" />
              {isId ? 'Bali, Indonesia · WITA (UTC+8)' : 'Bali, Indonesia · UTC+8'}
            </p>
          </div>

          <ul ref={listRef} className="sr-fade-up contact-list">
            <li>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="contact-row">
                <span className="contact-row__label">WhatsApp</span>
                <span className="contact-row__value">{CONTACT.whatsappDisplay}</span>
                <Icon className="fa-solid fa-arrow-up-right contact-row__arrow" aria-hidden="true" />
              </a>
            </li>

            <li>
              <div className="contact-row contact-row--static">
                <span className="contact-row__label">Email</span>
                <a className="contact-row__value" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact-copy"
                  aria-label={isId ? 'Salin alamat email' : 'Copy email address'}
                >
                  <Icon
                    className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`}
                    aria-hidden="true"
                  />
                  <span>{copied ? (isId ? 'Tersalin' : 'Copied') : (isId ? 'Salin' : 'Copy')}</span>
                </button>
              </div>
            </li>

            <li>
              <div className="contact-row contact-row--static">
                <span className="contact-row__label">{isId ? 'Lokasi' : 'Location'}</span>
                <span className="contact-row__value">Bali, Indonesia</span>
              </div>
            </li>

            <li>
              <div className="contact-row contact-row--static">
                <span className="contact-row__label">{isId ? 'Jejaring' : 'Social'}</span>
                <div className="contact-socials">
                  {socials.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social"
                      aria-label={label}
                    >
                      <Icon className={`${icon}`} aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
