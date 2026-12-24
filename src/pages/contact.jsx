import React, { useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import '../styles/main.css';

function Contact() {
  const form = useRef(null);
  const [formData, setFormData] = useState({ user_name: '', user_email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '', submit: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!formData.user_name.trim()) nextErrors.user_name = 'Name is required.';
    if (!formData.user_email.trim()) nextErrors.user_email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.user_email)) nextErrors.user_email = 'Enter a valid email address.';
    if (!formData.message.trim()) nextErrors.message = 'Message is required.';
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return; }

    setIsSending(true);
    try {
      await emailjs.sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      );
      setIsSubmitted(true);
      setFormData({ user_name: '', user_email: '', message: '' });
    } catch {
      setErrors({ submit: 'Message could not be sent. Please try again or email me directly.' });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-page" id="contact">
      <div className="contact-copy" data-aos="fade-up">
        <p className="eyebrow">HAVE A PROJECT OR JUST WANT TO SAY HELLO?</p>
        <h2 className="contact-heading">Let’s make something meaningful.</h2>
        <p className="contact-description">I’m always happy to connect about technology, projects, and opportunities to learn.</p>
        <div className="contact-icons">
          <a href="https://github.com/johngarnsey" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub className="contact-icon" /></a>
          <a href="https://www.linkedin.com/johngarnsey" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin className="contact-icon" /></a>
          <a href="mailto:john.garnsey@hotmail.com" aria-label="Email"><FaEnvelope className="contact-icon" /></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} ref={form} data-aos="fade-up" data-aos-delay="100" noValidate>
        {isSubmitted && <p className="success-message" role="status">Thanks — your message has been sent.</p>}
        {errors.submit && <p className="error-message" role="alert">{errors.submit}</p>}
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="user_name" value={formData.user_name} onChange={handleChange} aria-invalid={Boolean(errors.user_name)} aria-describedby={errors.user_name ? 'name-error' : undefined} />
          {errors.user_name && <span className="error-message" id="name-error">{errors.user_name}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="user_email" value={formData.user_email} onChange={handleChange} aria-invalid={Boolean(errors.user_email)} aria-describedby={errors.user_email ? 'email-error' : undefined} />
          {errors.user_email && <span className="error-message" id="email-error">{errors.user_email}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
          {errors.message && <span className="error-message" id="message-error">{errors.message}</span>}
        </div>
        <button className="btn btn-gradient" type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send a message ↗'}</button>
      </form>
    </section>
  );
}
export default Contact;
