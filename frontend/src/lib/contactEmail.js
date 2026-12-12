export const contactEmail = 'kishorepa64@gmail.com';
export const contactPhone = '+91 6374308218';
export const contactWhatsappNumber = '916374308218';
export const contactWhatsappBaseUrl = `https://wa.me/${contactWhatsappNumber}`;

export function buildContactWhatsAppUrl({ name = '', phone = '', email = '', subject = '', message = '' } = {}) {
  const lines = [
    'Hello Kishore, I would like to connect:',
    '',
    `Name: ${name.trim()}`,
    ...(phone.trim() ? [`Phone: ${phone.trim()}`] : []),
    ...(email.trim() ? [`Email: ${email.trim()}`] : []),
    `Subject: ${subject.trim()}`,
    `Message: ${message.trim()}`,
  ];

  return `${contactWhatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
