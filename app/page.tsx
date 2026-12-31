import Image from "next/image";
import { Icon, type IconName } from "./components/icons";
import {
  CopyEmail,
  GatewayPreview,
  Navigation,
  RevealObserver,
} from "./components/interactive";
import { NeuralOrb } from "./components/neural-orb";
import aegisScreenshot from "../public/projects/aegis-gameplay.png";

const github = "https://github.com/ZelWolf";
const email = "chaudhryananay@gmail.com";

function ExternalLink({
  href,
  children,
  className = "text-link",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <Icon name="arrow" size={16} />
    </a>
  );
}

function SectionHeading({
  id,
  number,
  eyebrow,
  title,
  children,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow">
          <span>{number} /</span> {eyebrow}
        </p>
        <h2 id={id}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const skills: { icon: IconName; title: string; items: string }[] = [
  {
    icon: "spark",
    title: "AI & language models",
    items:
      "PyTorch · Transformers · LangChain · LangGraph · RAG · ChromaDB · Presidio",
  },
  {
    icon: "code",
    title: "Software & data",
    items:
      "Python · JavaScript · SQL · FastAPI · React · Next.js · Pandas · scikit-learn",
  },
  {
    icon: "layers",
    title: "Shipping & orchestration",
    items: "Docker · Git · GitHub Actions · Linux · Azure · Apache Airflow",
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <RevealObserver />
      <main id="main" className="container">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <a href="#contact" className="availability">
              <span className="status-dot" /> OPEN TO JUNIOR AI ENGINEER ROLES
              <Icon name="arrow" size={13} />
            </a>
            <p className="hero-intro">
              Hi, I’m Ananay Chaudhry <span className="intro-line" />
            </p>
            <h1 id="hero-title">
              Building AI.
              <br />
              <span>With intention.</span>
            </h1>
            <p className="hero-description">
              An AI engineer with a builder’s curiosity. I turn ideas into
              useful software, explore how models work, and care about the
              details that make systems trustworthy.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <Icon name="down" size={17} />
              </a>
              <a
                className="button button-secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                View resume <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="hero-socials">
              <ExternalLink href={github}>GitHub</ExternalLink>
              <ExternalLink href="https://www.linkedin.com/in/ananaychaudhry/">
                LinkedIn
              </ExternalLink>
              <a href={`mailto:${email}`}>
                Email <Icon name="arrow" size={13} />
              </a>
            </div>
          </div>
          <NeuralOrb />
          <div className="hero-footnote">
            <span>
              AI ENGINEERING <span className="footnote-plus">+</span> SOFTWARE{" "}
              <span className="footnote-plus">+</span> CURIOSITY
            </span>
            <a href="#projects">
              SCROLL TO EXPLORE <Icon name="down" size={13} />
            </a>
          </div>
        </section>

        <section
          id="projects"
          className="section projects-section"
          aria-labelledby="projects-title"
        >
          <SectionHeading
            id="projects-title"
            number="01"
            eyebrow="SELECTED WORK"
            title="From curiosity to code."
          >
            <p>
              A few things I’ve built.
              <br />
              Each one taught me something new.
            </p>
          </SectionHeading>
          <article className="featured-project" data-reveal>
            <div className="featured-content">
              <div className="project-topline">
                <span className="featured-label">
                  <Icon name="spark" size={13} /> FLAGSHIP PROJECT
                </span>
                <span className="project-index">01 / 04</span>
              </div>
              <div className="featured-title">
                <span className="project-symbol">
                  <Icon name="shield" size={27} />
                </span>
                <h3>
                  Sentinel<span>AI Trust Gateway</span>
                </h3>
              </div>
              <p className="featured-description">
                A security checkpoint between an application and its LLM.
                Inspects requests, redacts personal data, and evaluates policy
                violations before they reach the model.
              </p>
              <ul className="feature-list">
                <li>
                  <Icon name="check" size={14} /> Fast, deterministic PII and
                  secret detection
                </li>
                <li>
                  <Icon name="check" size={14} /> Context-aware policy checks
                  with LangGraph & RAG
                </li>
                <li>
                  <Icon name="check" size={14} /> Audit logs and a Streamlit
                  monitoring dashboard
                </li>
              </ul>
              <div className="project-metrics">
                <div>
                  <strong>150</strong>
                  <span>evaluation cases</span>
                </div>
                <div>
                  <strong>
                    96.7<span>%</span>
                  </strong>
                  <span>decision accuracy</span>
                </div>
                <div>
                  <strong>
                    17.9<span>ms</span>
                  </strong>
                  <span>avg. layer 1 latency</span>
                </div>
              </div>
              <p className="metric-note">
                Project evaluation results; not a production benchmark.
              </p>
              <Tags
                items={["Python", "FastAPI", "LangGraph", "ChromaDB", "Docker"]}
              />
              <ExternalLink
                href={`${github}/ai-trust-gateway`}
                className="text-link featured-link"
              >
                Explore the repository
              </ExternalLink>
            </div>
            <div className="featured-visual">
              <GatewayPreview />
            </div>
          </article>

          <div className="project-grid">
            <article className="project-card" data-reveal>
              <a
                className="project-visual sentiment-visual"
                href={`${github}/movie_sentiment_analysis`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View SentimentScope on GitHub"
              >
                <div className="sentiment-window">
                  <div className="mini-window-header">
                    <span className="tiny-dot" /> SENTIMENTSCOPE
                    <span>IMDB / EVALUATION</span>
                  </div>
                  <div className="sentiment-score">
                    <strong>
                      75.9<span>%</span>
                    </strong>
                    <span>
                      test accuracy
                      <br />
                      <span className="muted">25,000 movie reviews</span>
                    </span>
                  </div>
                  <div className="accuracy-chart" aria-hidden="true">
                    <div>
                      <span style={{ height: "49%" }} />
                      <small>Epoch 1</small>
                    </div>
                    <div>
                      <span style={{ height: "68%" }} />
                      <small>Epoch 2</small>
                    </div>
                    <div>
                      <span style={{ height: "85%" }} />
                      <small>Epoch 3</small>
                    </div>
                  </div>
                </div>
                <span className="visual-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
              <div className="project-card-content">
                <p className="project-category">
                  MACHINE LEARNING <span>02 / 04</span>
                </p>
                <h3>SentimentScope</h3>
                <p>
                  A small Transformer, built and trained from scratch in PyTorch
                  to classify movie reviews. No pretrained model weights.
                </p>
                <Tags items={["PyTorch", "Transformers", "NLP"]} />
                <ExternalLink href={`${github}/movie_sentiment_analysis`}>
                  View project
                </ExternalLink>
              </div>
            </article>
            <article className="project-card" data-reveal>
              <a
                className="project-visual aegis-visual"
                href={`${github}/aegis-neural-defense`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Aegis Neural Defense game on GitHub"
              >
                <Image
                  src={aegisScreenshot}
                  alt="Aegis tower defense gameplay with a circuit battlefield and defense nodes"
                  sizes="(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 360px"
                  placeholder="blur"
                />
                <span className="game-label">
                  <span className="tiny-dot" /> BUILT FOR FUN
                </span>
                <span className="visual-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
              <div className="project-card-content">
                <p className="project-category">
                  CREATIVE CODING <span>03 / 04</span>
                </p>
                <h3>Aegis: Neural Defense</h3>
                <p>
                  Security concepts meet tower defense. A browser game with a
                  Canvas battlefield, upgradeable defenses, and procedural
                  audio.
                </p>
                <Tags items={["React", "TypeScript", "Canvas"]} />
                <ExternalLink href={`${github}/aegis-neural-defense`}>
                  Explore the game
                </ExternalLink>
              </div>
            </article>
            <article className="project-card" data-reveal>
              <a
                className="project-visual utility-visual"
                href="https://zelwolf.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit ZelWolf utility site"
              >
                <div className="utility-window">
                  <div className="utility-brand">
                    ZelWolf<span>.</span>
                    <span>SMALL TOOLS. LESS FRICTION.</span>
                  </div>
                  <div className="utility-tools">
                    <div>
                      <Icon name="file" size={23} />
                      <span>File tools</span>
                    </div>
                    <div>
                      <Icon name="code" size={23} />
                      <span>Dev tools</span>
                    </div>
                    <div>
                      <Icon name="layers" size={23} />
                      <span>Goal tracker</span>
                    </div>
                  </div>
                  <div className="utility-bottom">
                    <span className="tiny-dot" /> LOCAL BY DEFAULT{" "}
                    <span>↗</span>
                  </div>
                </div>
                <span className="visual-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
              <div className="project-card-content">
                <p className="project-category">
                  INDEPENDENT BUILDING <span>04 / 04</span>
                </p>
                <h3>The ZelWolf toolkit</h3>
                <p>
                  My corner of the web for practical tools: file conversion,
                  developer utilities, and a goal tracker. Simple, private, and
                  free to use.
                </p>
                <Tags items={["Web tools", "Privacy", "Side projects"]} />
                <ExternalLink href="https://zelwolf.com">
                  Visit zelwolf.com
                </ExternalLink>
              </div>
            </article>
          </div>
          <div className="projects-end" data-reveal>
            <span>More experiments, notebooks, and work in progress.</span>
            <ExternalLink href={github}>Find me on GitHub</ExternalLink>
          </div>
        </section>

        <section
          id="experience"
          className="section experience-section"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            id="experience-title"
            number="02"
            eyebrow="EXPERIENCE"
            title="Learning by doing."
          >
            <a
              href="/resume.pdf"
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Full resume <Icon name="arrow" size={16} />
            </a>
          </SectionHeading>
          <div className="experience-list">
            <article className="experience-item" data-reveal>
              <div className="experience-meta">
                <span className="experience-date">OCT — NOV 2026</span>
                <span className="experience-type">Freelance · Remote, UK</span>
              </div>
              <div className="experience-body">
                <div className="experience-title">
                  <h3>Software Engineer</h3>
                  <span>Dream Property Guru Limited</span>
                </div>
                <p>
                  Helped modernize a WordPress property platform with Next.js,
                  React, and a Laravel backend. Owned features from API
                  integration to deployment, using AI coding tools with manual
                  code review.
                </p>
                <ul>
                  <li>
                    Shipped radius search, property filters, HubSpot
                    integration, and technical SEO.
                  </li>
                  <li>
                    Reduced featured-property load time from 8.35s to 4.2s in
                    development benchmarks through caching and request
                    optimization.
                  </li>
                </ul>
                <Tags
                  items={[
                    "Next.js",
                    "React",
                    "REST APIs",
                    "AI-assisted development",
                  ]}
                />
              </div>
            </article>
            <article className="experience-item" data-reveal>
              <div className="experience-meta">
                <span className="experience-date">JUN — AUG 2025</span>
                <span className="experience-type">
                  Internship · Remote, India
                </span>
              </div>
              <div className="experience-body">
                <div className="experience-title">
                  <h3>Machine Learning Intern</h3>
                  <span>Pratinik Infotech</span>
                </div>
                <p>
                  Built an NLP pipeline to organize 78,312 unlabeled support
                  tickets into five categories for automated routing.
                </p>
                <ul>
                  <li>
                    Combined TF-IDF, NMF, and part-of-speech tagging to create
                    training labels.
                  </li>
                  <li>
                    Trained an XGBoost classifier with a 0.91 F1-score and 6.5
                    ms inference latency in project evaluation.
                  </li>
                </ul>
                <Tags items={["Python", "NLP", "scikit-learn", "XGBoost"]} />
              </div>
            </article>
          </div>
        </section>

        <section
          id="about"
          className="section about-section"
          aria-labelledby="about-title"
        >
          <SectionHeading
            id="about-title"
            number="03"
            eyebrow="A LITTLE ABOUT ME"
            title="Engineer. Learner. Builder."
          />
          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p className="about-lead">
                I like understanding how things work.
                <br />
                <span>Then building something with it.</span>
              </p>
              <p>
                I’m an Electronics and Communication Engineering graduate from
                JIIT, Noida, working toward my first full-time AI engineering
                role.
              </p>
              <p>
                My projects move between language models, backend systems, and
                the occasional game. I learn best by building, testing my
                assumptions, and making the next version a little better.
              </p>
              <p>
                I use AI coding tools as part of my workflow, and take
                responsibility for reviewing, debugging, and understanding what
                I ship.
              </p>
              <div className="education">
                <span className="education-icon">
                  <Icon name="code" size={20} />
                </span>
                <div>
                  <strong>B.Tech · Electronics & Communication</strong>
                  <span>Jaypee Institute of Information Technology</span>
                  <small>2022 — 2026 · Noida, India</small>
                </div>
              </div>
              <div className="scholar-note">
                <Icon name="spark" size={17} />
                <p>
                  <strong>AWS AI & ML Scholar 2026</strong>
                  <span>
                    Selected among the top 4.5% of 100,000 applicants.
                  </span>
                </p>
              </div>
            </div>
            <div className="skills-panel" id="skills" data-reveal>
              <p className="eyebrow">MY WORKING TOOLKIT</p>
              <p className="skills-intro">
                Tools I’ve worked with across projects, coursework, and client
                work.
              </p>
              {skills.map((skill) => (
                <div className="skill-group" key={skill.title}>
                  <span className="skill-icon">
                    <Icon name={skill.icon} size={19} />
                  </span>
                  <div>
                    <h3>{skill.title}</h3>
                    <p>{skill.items}</p>
                  </div>
                </div>
              ))}
              <div className="toolkit-note">
                <span className="tiny-dot" /> Learning continuously. Building
                deliberately.
              </div>
            </div>
          </div>
        </section>

        <section
          id="certs"
          className="certifications-section"
          aria-labelledby="certs-title"
          data-reveal
        >
          <div className="credentials-heading">
            <p className="eyebrow">CONTINUED LEARNING</p>
            <h2 id="certs-title">A few milestones along the way.</h2>
          </div>
          <div className="certification-grid">
            <a
              className="certification-card"
              href="/certificates/ai-orchestration.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="cert-logo astro-logo">
                a<span>✳</span>
              </span>
              <div>
                <span className="cert-issuer">ASTRONOMER</span>
                <h3>AI Orchestration Fundamentals</h3>
                <span className="cert-detail">Certified · December 2026</span>
              </div>
              <Icon name="arrow" size={16} />
            </a>
            <div className="certification-card">
              <span className="cert-logo microsoft-logo" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <div>
                <span className="cert-issuer">MICROSOFT</span>
                <h3>Azure AI Cloud Developer Associate</h3>
                <span className="cert-detail">
                  Microsoft Certified · AI-200
                </span>
              </div>
            </div>
            <div className="certification-card">
              <span className="cert-logo airflow-logo">
                <Icon name="layers" size={26} />
              </span>
              <div>
                <span className="cert-issuer">ASTRONOMER</span>
                <h3>Apache Airflow</h3>
                <span className="cert-detail">
                  Certification · Workflow orchestration
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
          data-reveal
        >
          <div className="contact-decoration" aria-hidden="true">
            ✳
          </div>
          <p className="eyebrow">
            <span className="status-dot" /> WHAT’S NEXT?
          </p>
          <h2 id="contact-title">
            Good work starts
            <br />
            with a <span>conversation.</span>
          </h2>
          <p>
            I’m looking for a team where I can contribute, keep learning,
            <br className="desktop-break" /> and build useful AI systems. Have
            something in mind?
          </p>
          <div className="contact-email">
            <a href={`mailto:${email}`}>
              {email}
              <Icon name="arrow" size={25} />
            </a>
            <CopyEmail />
          </div>
          <div className="contact-links">
            <ExternalLink href="https://www.linkedin.com/in/ananaychaudhry/">
              LinkedIn
            </ExternalLink>
            <ExternalLink href={github}>GitHub</ExternalLink>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume <Icon name="arrow" size={15} />
            </a>
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <a href="#home" className="wordmark" aria-label="Back to top">
          ac<span>.</span>
        </a>
        <p>
          © {new Date().getFullYear()} Ananay Chaudhry
          <span>Built with curiosity & a little help from AI.</span>
        </p>
        <a href="#home" className="back-top">
          BACK TO TOP <Icon name="down" size={14} />
        </a>
      </footer>
    </>
  );
}
