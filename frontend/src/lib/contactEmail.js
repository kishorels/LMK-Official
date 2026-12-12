export const contactEmail = 'kishorepa64@gmail.com';
export const contactPhone = '+91 6374308218';
export const contactWhatsappNumber = '916374308218';
export const contactWhatsappBaseUrl = `https://wa.me/${contactWhatsappNumber}`;

export function buildContactWhatsAppUrl({ name = '', email = '', subject = '', message = '' } = {}) {
  const lines = [
    'Hello Kishore, I would like to connect:',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Subject: ${subject.trim()}`,
    `Message: ${message.trim()}`,
  ];

  return `${contactWhatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function sendContactMessage({ name, email, subject, message }) {
  const { default: emailjs } = await import('@emailjs/browser');
  return emailjs.send('service_4zmo67o', 'template_qkacdr4', {
    from_name: name,
    from_email: email,
    subject,
    message,
    to_email: contactEmail,
    to_phone: contactPhone,
  }, '2qvtGHXpgNJABVWcG');
}
