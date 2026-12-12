import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  buildContactWhatsAppUrl,
  contactPhone,
} from '../../lib/contactEmail';
import JellyText from './JellyText';

export default function ContactForm() {
  const [feedback, setFeedback] = useState(''),
    [whatsappUrl, setWhatsappUrl] = useState('');

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get('name')).trim(),
      phone: String(fields.get('phone')).trim(),
      subject: String(fields.get('subject')).trim(),
      message: String(fields.get('message')).trim(),
    };
    const nextWhatsappUrl = buildContactWhatsAppUrl(payload);

    const opened = window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
    form.reset();
    setWhatsappUrl(nextWhatsappUrl);
    setFeedback(
      opened
        ? `Opened WhatsApp (${contactPhone}) with your details.`
        : `Tap below to send your details on WhatsApp (${contactPhone}).`
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-pair">
        <label>
          <JellyText>Name</JellyText>
          <input autoComplete="name" name="name" placeholder="Your name" maxLength={100} required />
        </label>
        <label>
          <JellyText>Phone Number</JellyText>
          <input
            autoComplete="tel"
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            maxLength={20}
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
        <button className="button white" type="submit">
          <MessageCircle size={18} />
          <JellyText>Send on WhatsApp</JellyText>
          <ArrowUpRight size={18} />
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
            <JellyText>{`Open WhatsApp (${contactPhone})`}</JellyText>
            <ArrowUpRight size={17} />
          </a>
        </div>
      )}
    </form>
  );
}
