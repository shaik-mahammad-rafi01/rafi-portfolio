import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../../data/Certifications";
import "./Certifications.css";

function Certifications() {
  return (
    <section id="credentials" className="certifications">
      <div className="certifications-container">

        <div className="section-heading">
          <span>CREDENTIALS</span>
          <h2>Credentials &amp; certifications</h2>
        </div>

        <div className="certifications-grid">
          {certifications.map((certification) => (
            <article
              className="certification-card"
              key={certification.credentialId}
            >
              <div className="certification-icon">
                <Award size={20} />
              </div>

              <div className="certification-content">
                <h3>{certification.title}</h3>

                <p className="certification-subtitle">
                  {certification.issuer} · {certification.date}
                </p>

                <div className="certification-footer">
                  <span className="certification-id">
                    Credential ID: #{certification.credentialId}
                  </span>

                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="certification-verify"
                      aria-label={`Verify ${certification.title}`}
                    >
                      <span>Verify</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;
