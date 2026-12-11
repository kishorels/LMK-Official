export const contactEmail = 'kishorepa64@gmail.com';

export async function sendContactMessage({ name, email, subject, message }) {
  const { default: emailjs } = await import('@emailjs/browser');
  return emailjs.send('service_4zmo67o', 'template_qkacdr4', {
    from_name: name,
    from_email: email,
    subject,
    message,
    to_email: contactEmail,
  }, '2qvtGHXpgNJABVWcG');
}
