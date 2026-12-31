import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "./components/brand-logo";
import { GatewayWorkbench } from "./components/gateway-workbench";
import { Icon, type IconName } from "./components/icons";
import { Navigation, RevealObserver } from "./components/interactive";
import {
  contributions,
  credentials,
  experience,
  flagship,
  profile,
  projects,
  skills,
  type Credential,
  type Project,
} from "./content/portfolio";
import zeltrailClock from "../public/projects/zeltrail-clock.webp";

function ExternalLink({
  href,
  children,
  className = "text-link",
  icon = "arrow",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: IconName;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <Icon name={icon} size={15} />
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <ExternalLink href={profile.github} icon="github">
        <Icon name="github" size={19} /> GitHub
      </ExternalLink>
      <ExternalLink href={profile.linkedin} icon="linkedin">
        <Icon name="linkedin" size={18} /> LinkedIn
      </ExternalLink>
    </div>
  );
}

function SectionHeading({
  id,
  number,
  title,
  description,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-title">
        <span className="section-number">{number}</span>
        <h2 id={id}>
          {title}
          <span>.</span>
        </h2>
      </div>
      <p>{description}</p>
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

function ProjectVisual({ project }: { project: Project }) {
  if (project.image)
    return (
      <div className="project-art custom-project-art">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(max-width: 600px) 90vw, (max-width: 800px) 45vw, 380px"
        />
      </div>
    );
  if (project.id === "zeltrail")
    return (
      <div className="project-art zeltrail-art">
        <span className="art-corner mono">ZELTRAIL / PERSONAL TOOLS</span>
        <div className="zeltrail-type">
          Your time.
          <br />
          <em>Your territory.</em>
        </div>
        <Image
          src={zeltrailClock}
          alt="ZelTrail’s illustrated wolf curled around a focus clock"
          sizes="(max-width: 700px) 85vw, 320px"
          placeholder="blur"
        />
        <span className="art-bottom">
          <span className="status-dot" /> A little room to focus.
        </span>
      </div>
    );
  if (project.id === "sentimentscope")
    return (
      <div className="project-art sentiment-art">
        <span className="art-corner mono">TRAINED FROM RANDOM WEIGHTS</span>
        <div className="model-shape" aria-hidden="true">
          <div>
            Tokens<span>128</span>
          </div>
          <Icon name="down" size={12} />
          <div>
            Transformer<span>4 layers</span>
          </div>
          <Icon name="down" size={12} />
          <div className="model-output">
            <span>Positive</span>
            <span>Negative</span>
          </div>
        </div>
        <span className="art-bottom">
          <strong>75.9%</strong> test accuracy · IMDb
        </span>
      </div>
    );
  if (project.id !== "zelwolf")
    return (
      <div className="project-art generic-project-art">
        <span className="art-corner mono">
          {project.category.toUpperCase()}
        </span>
        <Icon name="code" size={35} />
        <span className="generic-project-name">{project.name}</span>
        <span className="art-bottom">
          {project.technologies.slice(0, 3).join(" / ")}
        </span>
      </div>
    );
  return (
    <div className="project-art utilities-art">
      <span className="art-corner mono">ZELWOLF.COM</span>
      <div className="utility-name">
        Small tools.
        <br />
        <em>Less friction.</em>
      </div>
      <div className="utility-icons" aria-hidden="true">
        <span>
          <Icon name="file" size={25} />
          Files
        </span>
        <span>
          <Icon name="code" size={25} />
          Code
        </span>
        <span>
          <Icon name="clock" size={25} />
          Focus
        </span>
      </div>
      <span className="art-bottom">Runs in your browser.</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card project-${project.id}`} data-reveal>
      <a
        className="project-art-link"
        href={project.live || project.repository}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name}`}
      >
        <ProjectVisual project={project} />
        <span className="project-art-arrow">
          <Icon name="arrow" size={18} />
        </span>
      </a>
      <div className="project-card-body">
        <p className="project-category">
          <span>{project.category}</span>
          <span>0{index + 2}</span>
        </p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <Tags items={project.technologies} />
        <p className="project-note">{project.note}</p>
        <div className="project-card-links">
          {project.live && (
            <ExternalLink href={project.live}>Visit site</ExternalLink>
          )}
          {project.repository && (
            <ExternalLink
              href={project.repository}
              className="text-link source-link"
            >
              <Icon name="github" size={15} /> Source
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}

function CredentialCard({ credential }: { credential: Credential }) {
  const content = (
    <>
      <div className="credential-top">
        <BrandLogo brand={credential.brand} />
        {credential.featured && (
          <span className="credential-highlight">
            {credential.brand === "aws" ? "SCHOLARSHIP" : "CERTIFIED"}
          </span>
        )}
        {credential.href && <Icon name="arrow" size={15} />}
      </div>
      <h3>{credential.title}</h3>
      <p>{credential.detail}</p>
    </>
  );
  return credential.href ? (
    <a
      className={`credential-card ${credential.featured ? "credential-featured" : ""}`}
      href={credential.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <article
      className={`credential-card ${credential.featured ? "credential-featured" : ""}`}
    >
      {content}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <RevealObserver />
      <main id="main" className="shell">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-topline">
            <p className="micro-label">
              PERSONAL WEBSITE / {new Date().getFullYear()}
            </p>
            <Link className="availability" href="/contact">
              <span className="status-dot" /> Open to opportunities{" "}
              <Icon name="arrow" size={13} />
            </Link>
          </div>
          <div className="hero-grid">
            <div className="hero-identity">
              <p className="hero-greeting">Hello. I’m</p>
              <h1 id="hero-title">
                Ananay
                <br />
                <span>Chaudhry</span>
                <span className="name-period">.</span>
              </h1>
              <div className="hero-roles">
                {profile.roles.map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>
            </div>
            <div className="hero-details">
              <span className="hero-annotation">
                A bit about the person
                <br />
                <span>behind the code ↙</span>
              </span>
              <p className="hero-description">{profile.introduction}</p>
              <a href="#projects" className="button button-primary">
                See what I’m building <Icon name="down" size={16} />
              </a>
              <SocialLinks />
              <div className="hero-location">
                <span className="location-cross" aria-hidden="true">
                  +
                </span>
                {profile.location}
                <span>Available for AI & backend roles</span>
              </div>
            </div>
          </div>
          <div className="hero-index">
            <p>
              <Icon name="terminal" size={17} />
              <span>Linux on the desk. Python in the editor.</span>
            </p>
            <div>
              <a href="#projects">
                <strong>{String(projects.length + 1).padStart(2, "0")}</strong>{" "}
                PROJECTS
              </a>
              <a href="#experience">
                <strong>{String(experience.length).padStart(2, "0")}</strong>{" "}
                WORK ROLES
              </a>
              <a href="#credentials">
                <strong>{String(credentials.length).padStart(2, "0")}</strong>{" "}
                CREDENTIALS
              </a>
            </div>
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
            title="Selected projects"
            description="Working software, experiments, and things I use myself."
          />
          <article className="flagship-project" data-reveal>
            <div className="flagship-top">
              <span className="project-label">
                <span className="status-dot" /> FEATURED PROJECT
              </span>
              <span className="mono">01 / AI APPLICATION SECURITY</span>
            </div>
            <div className="flagship-grid">
              <div className="flagship-copy">
                <span className="flagship-symbol">
                  <Icon name="shield" size={28} />
                </span>
                <h3>
                  {flagship.name}
                  <span>{flagship.subtitle}</span>
                </h3>
                <p className="flagship-description">{flagship.description}</p>
                <Tags items={flagship.technologies} />
                <div className="flagship-metrics">
                  {flagship.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
                <p className="metric-note">
                  Results from the project’s evaluation suite.
                </p>
                <ExternalLink
                  href={flagship.repository}
                  className="text-link repository-link"
                >
                  <Icon name="github" size={17} /> Read the code
                </ExternalLink>
                <div className="project-notes">
                  <details>
                    <summary>
                      What I built <Icon name="chevron" size={14} />
                    </summary>
                    <p>
                      An asynchronous FastAPI gateway with deterministic
                      detection, a LangGraph policy workflow, SQLite audit logs,
                      and a Streamlit dashboard. Packaged with Docker Compose.
                    </p>
                  </details>
                  <details>
                    <summary>
                      What I learned <Icon name="chevron" size={14} />
                    </summary>
                    <p>
                      Fast rules and model reasoning solve different problems.
                      The useful part was deciding when to stop early, when to
                      ask for context, and how to evaluate both without hiding
                      mistakes in one accuracy number.
                    </p>
                  </details>
                </div>
              </div>
              <GatewayWorkbench />
            </div>
          </article>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <div className="section-end">
            <p>The rest lives on GitHub.</p>
            <ExternalLink href={profile.github}>
              Browse repositories <Icon name="github" size={15} />
            </ExternalLink>
          </div>
        </section>

        <section
          id="experience"
          className="section"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            id="experience-title"
            number="02"
            title="Work experience"
            description="Client work and an internship. Real problems to learn from."
          />
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-row" data-reveal key={job.company}>
                <div className="experience-index mono">0{index + 1}</div>
                <div className="experience-meta">
                  <span className="experience-period">{job.period}</span>
                  <span>{job.type}</span>
                  <small>{job.location}</small>
                </div>
                <div className="experience-body">
                  <div className="experience-role">
                    <h3>{job.role}</h3>
                    <span>{job.company}</span>
                  </div>
                  <p>{job.summary}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Tags items={job.technologies} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <SectionHeading
            id="about-title"
            number="03"
            title="The person & the tools"
            description="AI, backend systems, and a long list of things to understand."
          />
          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p className="about-opening">
                I like computers.
                <br />
                <em>And figuring things out.</em>
              </p>
              <p>
                I studied Electronics and Communication Engineering at JIIT,
                Noida. Somewhere between coursework, Python notebooks, and
                fixing things on Linux, software became the part I wanted to
                spend more time on.
              </p>
              <p>
                These days I’m interested in how language models fit into actual
                applications: the APIs around them, the data they use, and the
                checks they need.
              </p>
              <p>
                I also make small web tools. Some solve a daily annoyance. Some
                are just a good excuse to learn something.
              </p>
              <p>
                I use AI coding tools, then review, debug, and test the work
                myself.
              </p>
              <div className="education-note">
                <span className="micro-label">EDUCATION</span>
                <strong>B.Tech, Electronics & Communication</strong>
                <span>Jaypee Institute of Information Technology</span>
                <span>2022 to 2026 · Noida, India</span>
              </div>
            </div>
            <div className="toolkit" data-reveal>
              <div className="toolkit-heading">
                <Icon name="terminal" size={19} />
                <h3>The working toolkit</h3>
              </div>
              <p className="toolkit-description">
                Used across projects, coursework, and client work.
              </p>
              {skills.map((group, index) => (
                <div className="skill-group" key={group.title}>
                  <span className="skill-number mono">0{index + 1}</span>
                  <div>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="credentials"
          className="section credentials-section"
          aria-labelledby="credentials-title"
        >
          <SectionHeading
            id="credentials-title"
            number="04"
            title="Credentials & learning"
            description="Certifications, a scholarship, and the subjects I’ve spent time on."
          />
          <div className="featured-credentials" data-reveal>
            {credentials
              .filter((credential) => credential.featured)
              .map((credential) => (
                <CredentialCard
                  key={credential.title}
                  credential={credential}
                />
              ))}
          </div>
          <div className="credential-grid" data-reveal>
            {credentials
              .filter((credential) => !credential.featured)
              .map((credential) => (
                <CredentialCard
                  key={credential.title}
                  credential={credential}
                />
              ))}
          </div>
        </section>

        {contributions.length > 0 && (
          <section
            id="open-source"
            className="section"
            aria-labelledby="contributions-title"
          >
            <SectionHeading
              id="contributions-title"
              number="05"
              title="Open source"
              description="Issues, documentation, and code contributed to other projects."
            />
            <div className="contributions-list">
              {contributions.map((contribution) => (
                <a
                  href={contribution.href}
                  key={contribution.href}
                  className="contribution-row"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="micro-label">
                    {contribution.type} · {contribution.date}
                  </span>
                  <h3>
                    {contribution.title}
                    <Icon name="arrow" size={18} />
                  </h3>
                  <span className="mono">{contribution.repository}</span>
                  <p>{contribution.summary}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        <section
          id="contact"
          className="section contact-section"
          aria-labelledby="contact-title"
        >
          <SectionHeading
            id="contact-title"
            number={contributions.length ? "06" : "05"}
            title="Get in touch"
            description="For roles, projects, or a good technical conversation."
          />
          <div className="contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="contact-title">
                Have something
                <br />
                <em>in mind?</em>
              </p>
              <p>
                I’m looking for AI engineering, backend, and automation roles.
                If my work looks relevant to your team, I’d like to hear from
                you.
              </p>
              <div className="contact-availability">
                <span className="status-dot" />
                <span>Open to full time roles & freelance work</span>
              </div>
              <SocialLinks />
            </div>
            <div className="contact-invitation" data-reveal>
              <p>
                Tell me a little about the role or project, and how I can help.
              </p>
              <Link className="button button-primary" href="/contact">
                Write a message <Icon name="arrow" size={16} />
              </Link>
              <span className="micro-label">ANANAY.ME/CONTACT</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell site-footer">
        <a href="#home" className="footer-name">
          Ananay Chaudhry<span>AI · Backend · Automation</span>
        </a>
        <span>© {new Date().getFullYear()} · Made on Linux.</span>
        <a href="#home" className="back-top">
          Back to top <Icon name="down" size={14} />
        </a>
      </footer>
    </>
  );
}
