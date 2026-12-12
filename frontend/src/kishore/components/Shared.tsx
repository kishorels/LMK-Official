import { MessageCircle } from 'lucide-react';
import { profile, socials } from '../lib/content';
import JellyText from './JellyText';
export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Kishore, home">
      <JellyText>{profile.name}</JellyText>
      <JellyText className="brand-period">.</JellyText>
    </a>
  );
}
export function Label({ children }: { children: string }) {
  return (
    <div className="section-label">
      <i aria-hidden="true" />
      <JellyText>{children}</JellyText>
    </div>
  );
}
export function Wave({ fill, single = false }: { fill: string; single?: boolean }) {
  return (
    <svg className="wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <path fill={fill} d={single
        ? 'M0 80C360 80 450 20 720 20S1080 80 1440 80V110H0Z'
        : 'M0 59C225 165 390 74 578 40S899 53 1086 65 1325 44 1440 0v111H0Z'} />
    </svg>
  );
}
export function SocialLinks() {
  return (
    <div className="social-links">
      {socials.map((s) => (
        <a key={s.name} href={s.url} aria-label={s.name}>
          <img src={'/kishore-media/icons/' + s.icon + '.webp'} alt="" width="20" height="20" />
        </a>
      ))}
      {profile.whatsappUrl && (
        <a
          href={profile.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Kishore"
        >
          <MessageCircle size={19} />
        </a>
      )}
    </div>
  );
}
