import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

const Tech3D = lazy(() => import("./Tech3D"));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

const categories = [
  {
    title: "Programming",
    blurb: "Languages I write day to day",
    accent: "cyan",
    Icon: CodeIcon,
    items: ["Java", "JavaScript", "PHP", "Python", "C++"],
  },
  {
    title: "Web & Database",
    blurb: "Front-end basics and data stores",
    accent: "pink",
    Icon: DatabaseIcon,
    items: ["HTML", "CSS", "MySQL", "SQL Server"],
  },
  {
    title: "Frameworks",
    blurb: "Libraries and platforms I build with",
    accent: "cyan",
    Icon: LayersIcon,
    items: [
      "React.js",
      "React Native",
      "Bootstrap",
      "ASP.NET Core MVC",
      "Entity Framework",
    ],
  },
];

export default function Techstack() {
  return (
    <section id="tech" className="tech-page">
      <Suspense fallback={null}>
        <Tech3D />
      </Suspense>
      <div className="tech-glow tech-glow--pink" aria-hidden="true" />
      <div className="tech-glow tech-glow--cyan" aria-hidden="true" />

      <div className="tech-header">
        <motion.p
          className="tech-kicker"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Tools & skills
        </motion.p>
        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show">
          Tech Stack
        </motion.h1>
        <motion.p
          className="tech-lead"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          The languages, databases, and frameworks I use to build web and mobile
          apps.
        </motion.p>
      </div>

      <div className="tech-grid">
        {categories.map((group, index) => {
          const Icon = group.Icon;
          return (
            <motion.article
              key={group.title}
              className={`tech-panel tech-panel--${group.accent}`}
              custom={index + 3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
            >
              <div className="tech-panel-top">
                <span className="tech-panel-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h2>{group.title}</h2>
                  <p className="tech-panel-blurb">{group.blurb}</p>
                </div>
              </div>

              <ul className="tech-tags">
                {group.items.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
