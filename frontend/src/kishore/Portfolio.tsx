import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  CodeXml,
  Cpu,
  Database,
  Infinity as InfinityIcon,
  Layers3,
  Lightbulb,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import JellyText from './components/JellyText';
import { Label, SocialLinks, Wave } from './components/Shared';
import {
  profile,
  navigation,
  qualities,
  technologies,
  experience,
  achievements,
} from './lib/content';
import { experienceMonths, monthLabel } from './lib/experience';
const qualityIcons = [CodeXml, Lightbulb, Layers3, InfinityIcon];
export default function Portfolio() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero initialMonths={experienceMonths(new Date())} />
        <section id="about" data-nav="about" className="about pad">
          <div className="wrap about-layout">
            <div className="portrait-wrap reveal">
              <div className="portrait-ring" />
              <img
                src="/kishore-media/images/about-portrait.webp"
                srcSet="/kishore-media/images/about-portrait-420.webp 420w, /kishore-media/images/about-portrait.webp 600w"
                sizes="(max-width: 720px) clamp(160px, 52vw, 265px), 360px"
                decoding="async"
                alt="Kishore wearing headphones"
                width="600"
                height="630"
                loading="lazy"
              />
              <svg className="portrait-rays" viewBox="0 0 42 40" aria-hidden="true">
                <path d="m5 21 8-17m1 23L32 9m-9 24 16-6" />
              </svg>
            </div>
            <div className="about-copy reveal">
              <Label>About Me</Label>
              <h2>
                <JellyText>A Curious Mind.</JellyText>
                <br />
                <JellyText>A Creative Builder.</JellyText>
              </h2>
              <p>
                <JellyText>{profile.about}</JellyText>
              </p>
              <p>
                <JellyText>{profile.interests}</JellyText>
              </p>
            </div>
            <ul className="quality-list reveal">
              {qualities.map(([name, desc], i) => {
                const Icon = qualityIcons[i];
                return (
                  <li key={name}>
                    <span>
                      <Icon />
                    </span>
                    <div>
                      <h3>
                        <JellyText>{name}</JellyText>
                      </h3>
                      <p>
                        <JellyText>{desc}</JellyText>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <Wave fill="#faf9f6" />
        </section>
        <Expertise />
        <section id="skills" data-nav="skills" className="skills dark">
          <div className="wrap">
            <div className="section-head reveal">
              <div>
                <Label>Technology Stack</Label>
                <h2 id="toolbox-title">
                  <JellyText>My Digital</JellyText>
                  <br />{' '}
                  <em>
                    <JellyText>Toolbox.</JellyText>
                  </em>
                </h2>
              </div>
              <p>
                <JellyText>The technologies I use to turn ideas into real-world digital experiences.</JellyText>
              </p>
            </div>
            <div className="tech-list" role="region" aria-labelledby="toolbox-title" tabIndex={0}>
              {technologies.map((group) => (
                <div className="tech-row" key={group.name}>
                  <h3>
                    <JellyText>{group.name}</JellyText>
                  </h3>
                  <ul className="tech-tools">
                    {group.tools.map(([name, icon]) => (
                      <li key={name}>
                        {icon === 'database' ? (
                          <Database />
                        ) : icon === 'cpu' ? (
                          <Cpu />
                        ) : (
                          <img
                            loading="lazy"
                            src={'/kishore-media/icons/' + icon + '.webp'}
                            width="19"
                            height="19"
                            alt=""
                          />
                        )}
                        <JellyText>{name}</JellyText>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Projects />
        <section id="experience" data-nav="experience" className="experience pad">
          <div className="wrap experience-layout">
            <div className="reveal">
              <Label>Experience</Label>
              <h2>
                <JellyText>My Professional</JellyText>
                <br />
                <JellyText>Journey.</JellyText>
              </h2>
            </div>
            <div className="timeline">
              <i className="timeline-stem" />
              {experience.map((job) => (
                <article key={job.company} className="reveal">
                  <span className="eyebrow">
                    <JellyText>
                      {`${monthLabel(job.startMonth)} – ${job.endMonth ? monthLabel(job.endMonth) : 'Present'}`}
                    </JellyText>
                  </span>
                  <h3>
                    <JellyText>{job.company}</JellyText>
                  </h3>
                  {job.role && (
                    <b>
                      <JellyText>{job.role}</JellyText>
                    </b>
                  )}
                  {job.description && (
                    <p>
                      <JellyText>{job.description}</JellyText>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="achievements" data-nav="achievements" className="achievements pad light">
          <div className="wrap">
            <div className="reveal">
              <Label>Achievements &amp; Certifications</Label>
              <h2>
                <JellyText>Always Learning.</JellyText>
                <br />
                <em>
                  <JellyText>Always Building.</JellyText>
                </em>
              </h2>
            </div>
            <div className="honors">
              {achievements.map((item) => (
                <article className="reveal" key={item.name}>
                  {item.type === 'Course' ? <BookOpen /> : <Award />}
                  <div>
                    <JellyText className="eyebrow">{item.type}</JellyText>
                    <h3>
                      <JellyText>{item.name}</JellyText>
                    </h3>
                    <p>
                      <JellyText>{item.detail}</JellyText>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" data-nav="contact" className="contact dark pad">
          <div className="wrap contact-layout">
            <div className="reveal">
              <Label>Contact</Label>
              <h2>
                <JellyText>LET’S BUILD</JellyText>
                <br />
                <em>
                  <JellyText>SOMETHING.</JellyText>
                </em>
              </h2>
              <p>
                <JellyText>Have an idea, a project, or an opportunity? I’d love to hear from you.</JellyText>
              </p>
              <div className="contact-links">
                {profile.phone && (
                  <>
                    <a
                      className="email"
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={18} />
                      <JellyText>{`WhatsApp: ${profile.phone}`}</JellyText>
                      <ArrowUpRight size={16} />
                    </a>
                    <a
                      className="email"
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    >
                      <Phone size={18} />
                      <JellyText>{`Call: ${profile.phone}`}</JellyText>
                      <ArrowUpRight size={16} />
                    </a>
                  </>
                )}
              </div>
              <SocialLinks />
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="dark">
        <div className="wrap">
          <div className="footer-top">
            <p>
              <JellyText>{profile.role}</JellyText>
            </p>
            <nav aria-label="Footer navigation">
              <a href="/about"><JellyText>LMK SoftTech</JellyText></a>
              {navigation.map(([id, name]) => (
                <a key={id} href={'#' + id}>
                  <JellyText>{name}</JellyText>
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-brand">
            <JellyText>{profile.name}</JellyText>
            <JellyText className="brand-period">.</JellyText>
          </div>
          <div className="footer-bottom">
            <small>
              <JellyText>{`© ${new Date().getFullYear()} ${profile.name}`}</JellyText>
            </small>
            <SocialLinks />
            <a href="#home">
              <JellyText>Back to top</JellyText> <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
