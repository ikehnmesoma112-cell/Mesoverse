import { useMemo, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import SectionHeading from '../components/common/SectionHeading';
import { siteConfig } from '../data/siteConfig';
import { useContent } from '../context/ContentContext';

const initial = { name: '', email: '', subject: '', message: '', botField: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Please add a subject.';
  if (!values.message.trim()) errors.message = 'Please write a message.';
  else if (values.message.trim().length < 10) errors.message = 'Your message is a bit short ? please add a little more detail.';
  return errors;
}

function getFormspreeId(endpoint) {
  if (!endpoint) return '';
  const match = String(endpoint).match(/\/f\/([A-Za-z0-9]+)/);
  return match ? match[1] : '';
}

export default function ContactPage() {
  const { content } = useContent();
  const formId = useMemo(() => getFormspreeId(siteConfig.contact.formspreeEndpoint), []);
  const [state, handleSubmit] = useForm(formId || 'mzeroava');
  const whatsapp = content?.site?.socialLinks?.whatsapp || siteConfig.socialLinks.whatsapp;
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (values.botField) return;
    await handleSubmit(e);
  };

  const succeeded = state.succeeded;

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="section-label">Contact</p>
          <h1 className="section-title">Let?s create something <em>meaningful</em></h1>
          <p className="section-intro">Have a question, idea, or collaboration in mind? I?d love to hear from you.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <SectionHeading label="Get in touch" title={<>Send a <em>message</em></>} intro="Use the form and I?ll get back to you as soon as I can. You can also reach me through the social links in the footer." />
            <div className="card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                <strong style={{ color: 'var(--blush)' }}>WhatsApp:</strong>{' '}
                <a href={whatsapp} target="_blank" rel="noreferrer noopener" style={{ color: 'var(--lavender)' }}>{whatsapp.replace('https://wa.me/', '').replace(/^234/, '0') || 'WhatsApp'}</a>
              </p>
              <p style={{ color: 'var(--text-dim)', lineHeight: 1.8, marginTop: '0.75rem', fontSize: '0.92rem' }}>
                Contact form delivery is powered by Formspree.
              </p>
            </div>
          </div>

          <div className="card" style={{ padding: '2rem' }}>
            {succeeded ? (
              <div className="form-status success" role="status">
                Thank you for your message. It has been sent successfully.
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <p style={{ display: 'none' }} aria-hidden="true">
                  <label>Don?t fill this out: <input name="botField" value={values.botField} onChange={onChange} tabIndex={-1} autoComplete="off" /></label>
                </p>
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} placeholder="Your name" />
                  {errors.name ? <p className="field-error">{errors.name}</p> : null}
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="field-error" />
                </div>
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} placeholder="you@example.com" />
                  {errors.email ? <p className="field-error">{errors.email}</p> : null}
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="field-error" />
                </div>
                <div className="field">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" type="text" value={values.subject} onChange={onChange} placeholder="What is this about?" />
                  {errors.subject ? <p className="field-error">{errors.subject}</p> : null}
                  <ValidationError prefix="Subject" field="subject" errors={state.errors} className="field-error" />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={values.message} onChange={onChange} placeholder="Write your message here..." />
                  {errors.message ? <p className="field-error">{errors.message}</p> : null}
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="field-error" />
                </div>
                <button type="submit" className="btn btn-primary" disabled={state.submitting} style={{ width: '100%' }}>
                  {state.submitting ? 'Sending...' : 'Send message'}
                </button>
                <ValidationError errors={state.errors} className="form-status error" />
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
