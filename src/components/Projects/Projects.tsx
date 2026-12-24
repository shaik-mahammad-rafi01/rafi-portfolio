import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "../icons";
import { projects, type Project, type ProjectCategory } from "../../data/Projects";
import "./Projects.css";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Full Stack",
  "Mobile",
  "Frontend",
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-heading">
          <span>PROJECTS</span>
          <h2>Things I&apos;ve built</h2>
        </div>

        <div
          className="projects-filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTER_OPTIONS.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            const isActive = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(category)}
              >
                <span>{category}</span>
                <span className="project-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const projectIndex = projects.indexOf(project) + 1;
            const previewFeatures = project.features.slice(0, 3);
            const remainingCount = project.features.length - previewFeatures.length;

            return (
              <article className="project-card" key={project.title}>
                <div className="project-content">
                  <div className="project-top">
                    <div className="project-meta">
                      <span className="project-number">
                        {String(projectIndex).padStart(2, "0")}
                      </span>
                      <span className="project-category">{project.category}</span>
                    </div>

                    <div className="project-links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <GithubIcon size={19} />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                        >
                          <ExternalLink size={19} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3>{project.title}</h3>

                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    {previewFeatures.map((feature) => (
                      <div className="project-feature" key={feature}>
                        <span>•</span>
                        <p>{feature}</p>
                      </div>
                    ))}
                    {remainingCount > 0 && (
                      <p className="project-more-features">
                        +{remainingCount} more highlights
                      </p>
                    )}
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <button
                      type="button"
                      className="project-details-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>View Details</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <span className="project-category">
                  {selectedProject.category}
                </span>
                <h3 id="project-modal-title">{selectedProject.title}</h3>
              </div>

              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <p className="project-modal-description">
              {selectedProject.description}
            </p>

            <div className="project-modal-section">
              <h4>Key Highlights &amp; Implementation</h4>
              <ul className="project-modal-features">
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal-section">
              <h4>Tech Stack</h4>
              <div className="project-technologies">
                {selectedProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            {(selectedProject.githubUrl || selectedProject.liveUrl) && (
              <div className="project-modal-actions">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-modal-link"
                  >
                    <GithubIcon size={17} />
                    <span>Source Code</span>
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-modal-link project-modal-link-primary"
                  >
                    <ExternalLink size={17} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
