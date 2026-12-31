import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "../components/contact-form";
import { Icon } from "../components/icons";
import { Navigation } from "../components/interactive";
import { profile } from "../content/portfolio";

export const metadata: Metadata = {
  title: "Contact Ananay Chaudhry | AI, Backend & Automation",
  description:
    "Get in touch with Ananay Chaudhry about AI engineering, backend, automation roles, or a project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Ananay Chaudhry",
    description: "For roles, projects, or a good technical conversation.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation isContactPage />
      <main id="main" className="shell contact-page">
        <Link href="/" className="text-link return-link">
          <Icon name="down" size={15} /> Back to portfolio
        </Link>
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="micro-label">CONTACT / ANANAY.ME</p>
            <h1>
              Have something
              <br />
              <em>in mind?</em>
            </h1>
            <p>
              I’m looking for AI engineering, backend, and automation roles. If
              my work looks relevant to your team, I’d like to hear from you.
            </p>
            <p>
              A short introduction and a little context about the role or
              project is a good place to start.
            </p>
            <div className="contact-availability">
              <span className="status-dot" />
              <span>Open to full time roles & freelance work</span>
            </div>
            <div className="social-links">
              <a
                className="text-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={19} /> GitHub{" "}
                <Icon name="arrow" size={14} />
              </a>
              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" size={18} /> LinkedIn{" "}
                <Icon name="arrow" size={14} />
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
      <footer className="shell site-footer">
        <Link href="/" className="footer-name">
          {profile.name}
          <span>AI · Backend · Automation</span>
        </Link>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <Link href="/" className="text-link">
          Back to portfolio <Icon name="arrow" size={14} />
        </Link>
      </footer>
    </>
  );
}
