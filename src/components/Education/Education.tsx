import { GraduationCap } from "lucide-react";
import { educationData } from "../../data/Education";
import "./Education.css";

function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">

        <div className="section-heading">
          <span>EDUCATION</span>
          <h2>Where I studied</h2>
        </div>

        <div className="education-list">
          {educationData.map((education) => (
            <article
              className="education-card"
              key={`${education.institution}-${education.degree}`}
            >
              <div className="education-icon">
                <GraduationCap size={22} />
              </div>

              <div className="education-content">
                <div className="education-header">
                  <div>
                    <h3>{education.institution}</h3>
                    <h4>{education.degree}</h4>
                  </div>

                  <span className="education-duration">
                    {education.duration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;
