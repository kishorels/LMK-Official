import { useState } from 'react';
import { ArrowUpRight, LoaderCircle, MessageCircle } from 'lucide-react';
import {
  buildContactWhatsAppUrl,
  contactEmail,
  contactPhone,
  sendContactMessage,
} from '../../lib/contactEmail';
import JellyText from './JellyText';

export default function ContactForm() {
  const [sending, setSending] = useState(false),
    [feedback, setFeedback] = useState(''),
    [whatsappUrl, setWhatsappUrl] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get('name')).trim(),
      email: String(fields.get('email')).trim(),
      subject: String(fields.get('subject')).trim(),
      message: String(fields.get('message')).trim(),
    };
    const nextWhatsappUrl = buildContactWhatsAppUrl(payload);

    setSending(true);
    setFeedback('');
    setWhatsappUrl('');

    try {
      await sendContactMessage(payload);
      form.reset();
      setWhatsappUrl(nextWhatsappUrl);
      const opened = window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
      setFeedback(
        opened
          ? `Sent to ${contactEmail} and opened WhatsApp (${contactPhone}).`
          : `Sent to ${contactEmail}. Tap below to also send on WhatsApp (${contactPhone}).`
      );
    } catch {
      setWhatsappUrl(nextWhatsappUrl);
      setFeedback(
        `Email connection failed, but you can send your details directly to WhatsApp (${contactPhone}) below.`
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-pair">
        <label>
          <JellyText>Name</JellyText>
          <input autoComplete="name" name="name" placeholder="Your name" maxLength={100} required />
        </label>
        <label>
          <JellyText>Email</JellyText>
          <input
            autoComplete="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            maxLength={254}
            required
          />
        </label>
      </div>
      <label>
        <JellyText>Subject</JellyText>
        <input name="subject" placeholder="What’s on your mind?" maxLength={160} required />
      </label>
      <label>
        <JellyText>Message</JellyText>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell me about your idea…"
          maxLength={5000}
          required
        />
      </label>
      <div className="form-actions">
        <button className="button white" disabled={sending}>
          <JellyText>{sending ? 'Sending…' : 'Send Message'}</JellyText>
          {sending ? <LoaderCircle className="spin" size={18} /> : <ArrowUpRight size={18} />}
        </button>
      </div>
      <p className="form-feedback" role="status">
        <JellyText>{feedback}</JellyText>
      </p>
      {whatsappUrl && (
        <div className="form-feedback-wa">
          <a
            className="button outline"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} />
            <JellyText>{`Send on WhatsApp (${contactPhone})`}</JellyText>
            <ArrowUpRight size={17} />
          </a>
        </div>
      )}
    </form>
  );
}
