import { motion } from "framer-motion";

const RESUME_URL =
  "https://word-edit.officeapps.live.com/we/WordViewer/request.pdf?WOPIsrc=https%3A%2F%2Fmy%2Emicrosoftpersonalcontent%2Ecom%2Fpersonal%2F5116c32bb9109e9f%2F%5Fvti%5Fbin%2Fwopi%2Eashx%2Ffiles%2F04611e18ee204c5bb149cb580bb9417f&&&type=downloadpdfwithoutcomments&rndm=bf63ff6a-334d-4968-959c-a752c33dab14&usid=0d35564d-3f52-41ee-9b6e-7f153d17004a&build=20260311.5&waccluster=PSG4&&";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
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

function Aboutme() {
  return (
    <section className="about-page">
      <div className="about-glow about-glow--pink" aria-hidden="true" />
      <div className="about-glow about-glow--cyan" aria-hidden="true" />

      <div className="about-header">
        <motion.p
          className="about-kicker"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          A little intro
        </motion.p>
        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show">
          About Me
        </motion.h1>
        <motion.p
          className="about-lead"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Hi, I&apos;m <span className="about-name">Carine Tang</span> — a
          software engineer who loves building modern, user-friendly
          applications.
        </motion.p>
      </div>

      <motion.div
        className="about-story"
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
      >
        <p>
          I specialize in React, Node.js, Express, and MongoDB, creating
          responsive web and mobile applications that solve real-world problems.
          I enjoy turning ideas into clean, interactive, and functional digital
          experiences.
        </p>
        <p>
          I&apos;m always exploring new technologies and frameworks to grow my
          skills, and I enjoy collaborating on projects that challenge me both
          creatively and technically.
        </p>
      </motion.div>

      <div className="about-highlights">
        {highlights.map((item, index) => (
          <motion.div
            key={item.label}
            className={`about-chip about-chip--${item.accent}`}
            custom={index + 4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
          >
            <span className="about-chip-label">{item.label}</span>
            <span className="about-chip-value">{item.value}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="about-actions"
        custom={7}
        variants={fadeUp}
        initial="hidden"
        animate="show"
      >
        <motion.a
          className="about-cta about-cta--ghost"
          href="https://github.com/carinetang20"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          View My Work
        </motion.a>
        <motion.a
          className="about-cta"
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Aboutme;
