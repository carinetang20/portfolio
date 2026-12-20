import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

const Contact3D = lazy(() => import("./Contact3D"));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.7 2.35a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.75.34 1.54.57 2.35.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.58.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-6.6c0-1.57-.03-3.59-2.19-3.59-2.19 0-2.53 1.71-2.53 3.48V23h-4V8.5z" />
    </svg>
  );
}

const links = [
  {
    label: "Phone",
    value: "017-9142488",
    href: "tel:0179142488",
    accent: "cyan",
    Icon: PhoneIcon,
  },
  {
    label: "Email",
    value: "carinetang20@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=carinetang20@gmail.com",
    external: true,
    accent: "pink",
    Icon: EmailIcon,
  },
  {
    label: "GitHub",
    value: "github.com/carinetang20",
    href: "https://github.com/carinetang20",
    external: true,
    accent: "cyan",
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/carinetang20",
    href: "https://www.linkedin.com/in/carinetang20/",
    external: true,
    accent: "pink",
    Icon: LinkedInIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-page">
      <Suspense fallback={null}>
        <Contact3D />
      </Suspense>
      <div className="contact-glow contact-glow--pink" aria-hidden="true" />
      <div className="contact-glow contact-glow--cyan" aria-hidden="true" />

      <div className="contact-header">
        <motion.p
          className="contact-kicker"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Get in touch
        </motion.p>
        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show">
          Contact
        </motion.h1>
        <motion.p
          className="contact-lead"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Open to internships, junior roles, and collaborations. Email or
          LinkedIn is usually the fastest way to reach me.
        </motion.p>
      </div>

      <div className="contact-links">
        {links.map((item, index) => {
          const Icon = item.Icon;
          return (
            <motion.div
              key={item.label}
              className={`contact-link contact-link--${item.accent}`}
              custom={index + 3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
            >
              <div className="contact-link-top">
                <span className="contact-link-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="contact-link-label">{item.label}</span>
              </div>
              <a
                className="contact-link-value"
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
              >
                {item.value}
              </a>
            </motion.div>
          );
        })}
      </div>

      <motion.a
        className="contact-cta"
        href="https://mail.google.com/mail/?view=cm&fs=1&to=carinetang20@gmail.com"
        target="_blank"
        rel="noreferrer"
        custom={7}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        Send me an email
      </motion.a>
    </section>
  );
}
