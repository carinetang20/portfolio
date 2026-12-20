import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

const Projects3D = lazy(() => import("./Projects3D"));

const projects = [
  {
    name: "Community Connect",
    description:
      "A community platform built with PHP to help people connect and share.",
    url: "https://github.com/carinetang20/php",
    tags: ["PHP", "Community"],
    accent: "pink",
  },
  {
    name: "Hackathon",
    description:
      "Hackathon project exploring rapid prototyping and collaborative building.",
    url: "https://github.com/carinetang20/Hackathon",
    tags: [],
    accent: "cyan",
  },
  {
    name: "Sign Language",
    description:
      "Sign language recognition project focused on accessible communication.",
    url: "https://github.com/carinetang20/sign-language",
    tags: ["Accessibility", "ML"],
    accent: "violet",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Project() {
  return (
    <section id="projects" className="projects-page">
      <Suspense fallback={null}>
        <Projects3D />
      </Suspense>
      <div className="projects-glow projects-glow--pink" aria-hidden="true" />
      <div className="projects-glow projects-glow--cyan" aria-hidden="true" />

      <div className="projects-header">
        <motion.p
          className="projects-kicker"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Selected work
        </motion.p>
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Projects
        </motion.h1>
        <motion.p
          className="projects-lead"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Click any project to open its GitHub repo. Prefer a quick overview?
          Start with Community Connect or Sign Language.
        </motion.p>

        <motion.div
          className="projects-actions"
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <motion.a
            className="projects-chip"
            href="https://github.com/carinetang20"
            target="_blank"
            rel="noreferrer"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View GitHub
          </motion.a>
        </motion.div>
      </div>

      <div className="projects-grid">
        {projects.map((proj, index) => (
          <motion.a
            key={proj.name}
            className={`project-panel project-panel--${proj.accent}`}
            href={proj.url}
            target="_blank"
            rel="noreferrer"
            custom={index + 4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            whileHover={{ y: -12, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              className="project-cloud"
              animate={{
                y: [0, index % 2 === 0 ? -12 : 12, 0],
              }}
              transition={{
                duration: 5.2 + index * 0.55,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="cloud-puff cloud-puff--left" aria-hidden="true" />
              <span className="cloud-puff cloud-puff--right" aria-hidden="true" />
              <span className="cloud-puff cloud-puff--top" aria-hidden="true" />
              <div className="project-panel-float">
                <div className="project-panel-top">
                  <span className="project-index">0{index + 1}</span>
                </div>
                <h2>{proj.name}</h2>
                <p>{proj.description}</p>
                {proj.tags.length > 0 && (
                  <ul className="project-tags">
                    {proj.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default Project;
