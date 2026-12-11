import { useState } from 'react';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import { sendContactMessage } from '../../lib/contactEmail';
import JellyText from './JellyText';
export default function ContactForm() {
  const [sending, setSending] = useState(false),
    [feedback, setFeedback] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFeedback('');
    try {
      const fields = new FormData(form);
      await sendContactMessage({
        name: String(fields.get('name')).trim(),
        email: String(fields.get('email')).trim(),
        subject: String(fields.get('subject')).trim(),
        message: String(fields.get('message')).trim(),
      });
      form.reset();
      setFeedback('Thanks! Your message has been sent.');
    } catch {
      setFeedback('The connection failed. Your message is still here to retry.');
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
      <button className="button white" disabled={sending}>
        <JellyText>{sending ? 'Sending…' : 'Send Message'}</JellyText>
        {sending ? <LoaderCircle className="spin" size={18} /> : <ArrowUpRight size={18} />}
      </button>
      <p className="form-feedback" role="status">
        <JellyText>{feedback}</JellyText>
      </p>
    </form>
  );
}
