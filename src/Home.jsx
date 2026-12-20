import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";

const Hero3D = lazy(() => import("./Hero3D"));
const CodingDesk3D = lazy(() => import("./CodingDesk3D"));

const RESUME_URL =
  "https://word-edit.officeapps.live.com/we/WordViewer/request.pdf?WOPIsrc=https%3A%2F%2Fmy%2Emicrosoftpersonalcontent%2Ecom%2Fpersonal%2F5116c32bb9109e9f%2F%5Fvti%5Fbin%2Fwopi%2Eashx%2Ffiles%2F04611e18ee204c5bb149cb580bb9417f&&&type=downloadpdfwithoutcomments&rndm=bf63ff6a-334d-4968-959c-a752c33dab14&usid=0d35564d-3f52-41ee-9b6e-7f153d17004a&build=20260311.5&waccluster=PSG4&&";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
};

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const highlights = [
  {
    label: "Focus",
    value: "React, Node.js, Express, MongoDB",
    accent: "cyan",
  },
  {
    label: "Building",
    value: "Responsive web & mobile apps",
    accent: "pink",
  },
  {
    label: "Outside code",
    value: "Badminton, basketball, and tech trends",
    accent: "cyan",
  },
];

const orbitLinks = [
  {
    id: "about",
    label: "About Me",
    hint: "Scroll down",
    scrollTo: "about",
    accent: "pink",
  },
  {
    id: "tech",
    label: "Tech Stack",
    hint: "Tools I use",
    scrollTo: "tech",
    accent: "cyan",
  },
  {
    id: "projects",
    label: "Projects",
    hint: "My builds",
    scrollTo: "projects",
    accent: "cyan",
  },
  {
    id: "contact",
    label: "Contact",
    hint: "Say hello",
    scrollTo: "contact",
    accent: "pink",
  },
  {
    id: "github",
    label: "GitHub",
    hint: "carinetang20",
    href: "https://github.com/carinetang20",
    accent: "cyan",
  },
];

const deskProjects = [
  {
    id: "community",
    label: "Community Connect",
    blurb: "A PHP community platform for people to connect and share.",
    tags: ["PHP", "Community"],
    accent: "pink",
    href: "https://github.com/carinetang20/php",
  },
  {
    id: "hackathon",
    label: "Hackathon",
    blurb: "Rapid prototyping and collaborative building under pressure.",
    tags: ["Prototype", "Team"],
    accent: "cyan",
    href: "https://github.com/carinetang20/Hackathon",
  },
  {
    id: "sign",
    label: "Sign Language",
    blurb: "Recognition project focused on accessible communication.",
    tags: ["ML", "Accessibility"],
    accent: "pink",
    href: "https://github.com/carinetang20/sign-language",
  },
  {
    id: "all",
    label: "All Projects",
    blurb: "Browse the full list of builds and experiments.",
    tags: ["Portfolio"],
    accent: "cyan",
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [deskPaused, setDeskPaused] = useState(false);
  const project = deskProjects[activeProject];

  useEffect(() => {
    if (deskPaused) return undefined;
    const id = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % deskProjects.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [deskPaused]);

  const scrollToId = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOrbitClick = (link) => {
    if (link.scrollTo) scrollToId(link.scrollTo);
  };

  const goToProject = (index) => {
    setActiveProject(
      (index + deskProjects.length) % deskProjects.length
    );
    setDeskPaused(true);
  };

  const goPrevProject = () => goToProject(activeProject - 1);
  const goNextProject = () => goToProject(activeProject + 1);

  const openActiveProject = () => {
    if (project.href) {
      window.open(project.href, "_blank", "noopener,noreferrer");
      return;
    }
    scrollToId("projects");
  };

  return (
    <div className="home-page">
      <section className="home-hero">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>

        <div className="hero-glow hero-glow--pink" aria-hidden="true" />
        <div className="hero-glow hero-glow--cyan" aria-hidden="true" />

        <div className="hero-copy">
          <motion.p
            className="hero-greeting"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Hey there, I&apos;m
          </motion.p>

          <motion.h1
            className="hero-name"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Carine Tang
          </motion.h1>

          <motion.p
            className="hero-role"
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Full-Stack Developer
          </motion.p>

          <motion.p
            className="hero-lead"
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Computer Science graduate building web and mobile apps with React,
            JavaScript, PHP, and Python.
          </motion.p>
        </div>

        <div className="hero-visual">
          <motion.div
            className="hero-portrait-wrap"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
            transition={{
              opacity: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              y: {
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              },
            }}
          >
            <img
              className="hero-portrait"
              src="/carine.jpg"
              alt="Carine Tang"
            />
          </motion.div>

          {orbitLinks.map((link, index) => {
            const sharedProps = {
              className: `hero-orbit-btn hero-orbit-btn--${link.id} hero-orbit-btn--${link.accent}`,
              initial: { opacity: 0, scale: 0.7 },
              animate: {
                opacity: 1,
                scale: 1,
                y: [0, index % 2 === 0 ? -10 : 10, 0],
              },
              transition: {
                opacity: { delay: 0.35 + index * 0.08, duration: 0.55 },
                scale: { delay: 0.35 + index * 0.08, duration: 0.55 },
                y: {
                  duration: 4.2 + index * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.9 + index * 0.12,
                },
              },
              whileHover: { scale: 1.08, y: -2 },
              whileTap: { scale: 0.96 },
            };

            if (link.href) {
              return (
                <motion.a
                  key={link.id}
                  {...sharedProps}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="hero-orbit-label">{link.label}</span>
                  <span className="hero-orbit-hint">{link.hint}</span>
                </motion.a>
              );
            }

            return (
              <motion.button
                key={link.id}
                type="button"
                {...sharedProps}
                onClick={() => handleOrbitClick(link)}
              >
                <span className="hero-orbit-label">{link.label}</span>
                <span className="hero-orbit-hint">{link.hint}</span>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          className="hero-scroll-cue"
          onClick={() => scrollToId("about")}
          aria-label="Scroll to about section"
        >
          <span>About me</span>
          <span className="hero-scroll-arrow" aria-hidden="true" />
        </button>
      </section>

      <section id="about" className="home-about">
        <motion.div
          className="home-about-inner"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="home-about-kicker">A little intro</p>
          <h2 className="home-about-title">About Me</h2>
          <p className="home-about-lead">
            Hi, I&apos;m <span className="home-about-name">Carine Tang</span> — a
            software engineer who loves building modern, user-friendly
            applications.
          </p>

          <div className="home-about-story">
            <p>
              I specialize in React, Node.js, Express, and MongoDB, creating
              responsive web and mobile apps that solve real problems. I enjoy
              turning ideas into clean, interactive digital experiences.
            </p>
            <p>
              I hold a Bachelor of Computer Science. I&apos;m always exploring
              new tools, and I like collaborating on projects that stretch me
              creatively and technically.
            </p>
            <p>
              When I&apos;m offline, you&apos;ll usually find me playing badminton
              or basketball, or catching up on tech trends.
            </p>
          </div>

          <div className="home-about-highlights">
            {highlights.map((item) => (
              <div
                key={item.label}
                className={`home-about-chip home-about-chip--${item.accent}`}
              >
                <span className="home-about-chip-label">{item.label}</span>
                <span className="home-about-chip-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="home-about-actions">
            <button
              type="button"
              className="homebtn homebtn--solid"
              onClick={() => scrollToId("featured")}
            >
              Explore Featured Work
            </button>
            <a
              className="homebtn"
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </section>

      <section
        id="featured"
        className="home-desk-scene"
        aria-label="Featured projects"
      >
        <div className="desk-intro">
          <p className="desk-intro-kicker">Featured work</p>
          <h2 className="desk-intro-title">Projects worth a look</h2>
          <p className="desk-intro-lead">
            Projects play on the pink Lego screen — use the arrows on the
            display, then click to open.
          </p>
        </div>

        <div
          className="desk-stage"
          onPointerEnter={() => setDeskPaused(true)}
          onPointerLeave={() => setDeskPaused(false)}
        >
          <Suspense fallback={null}>
            <CodingDesk3D
              accent="pink"
              autoRotate={false}
              project={project}
              activeIndex={activeProject}
              projectCount={deskProjects.length}
              onOpen={openActiveProject}
              onPrev={goPrevProject}
              onNext={goNextProject}
              onSelect={goToProject}
            />
          </Suspense>

          <p className="coding-desk-hint">
            Swipe on the pink screen · click to open
          </p>
        </div>
      </section>
    </div>
  );
}
