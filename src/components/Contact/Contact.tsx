import { useState, type FormEvent } from "react";
import { Mail, ArrowUpRight, Copy, Check, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons";
import { contact } from "../../data/Contact";
import "./Contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="section-heading">
          <span>CONTACT</span>
          <h2>Let&apos;s build something together</h2>
        </div>

        <div className="contact-content">
          <div className="contact-intro">
            <p>
              I&apos;m always open to discussing new opportunities, interesting
              projects, and ways we can work together.
            </p>

            <div className="contact-email-row">
              <a href={`mailto:${contact.email}`} className="contact-email">
                {contact.email}
                <ArrowUpRight size={18} />
              </a>

              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>

            <div className="contact-links">
              <a href={`mailto:${contact.email}`} className="contact-card">
                <div className="contact-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <span>Email</span>
                  <p>{contact.email}</p>
                </div>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div className="contact-icon">
                  <LinkedinIcon size={21} />
                </div>

                <div>
                  <span>LinkedIn</span>
                  <p>Connect with me</p>
                </div>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div className="contact-icon">
                  <GithubIcon size={21} />
                </div>

                <div>
                  <span>GitHub</span>
                  <p>View my repositories</p>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>

            <div className="contact-form-row">
              <label className="contact-field">
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status === "sent") setStatus("idle");
                  }}
                  required
                />
              </label>

              <label className="contact-field">
                <span>Your Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (status === "sent") setStatus("idle");
                  }}
                  required
                />
              </label>
            </div>

            <label className="contact-field">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me about your project or role..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status === "sent") setStatus("idle");
                }}
                required
              />
            </label>

            <button type="submit" className="contact-submit-btn">
              <Send size={16} aria-hidden="true" />
              <span>Send Message</span>
            </button>

            {status === "sent" && (
              <p className="contact-form-status" role="status">
                Your email client has been opened with your message draft.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
