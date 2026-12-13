import { useState } from "react";
import { Award, BriefcaseBusiness } from "lucide-react";
import { resume } from "../data/resume";

export function Experience() {
  const [view, setView] = useState<"impact" | "technical">("impact");
  return (
    <div>
      <div
        className="view-switch"
        role="group"
        aria-label="Experience detail view"
      >
        <button
          className={view === "impact" ? "active" : ""}
          onClick={() => setView("impact")}
        >
          Impact summary
        </button>
        <button
          className={view === "technical" ? "active" : ""}
          onClick={() => setView("technical")}
        >
          Technical view
        </button>
      </div>
      <div className="timeline">
        {resume.experience.map((job, i) => (
          <article className="timeline-item" key={job.company}>
            <div className="timeline-rail">
              <span className="timeline-dot">{i + 1}</span>
            </div>
            <div className="experience-card">
              <div className="experience-meta">
                <span className="mono">{job.period}</span>
                <span className="experience-location">{job.location}</span>
              </div>
              <div className="experience-heading">
                <div>
                  <h3>{job.role}</h3>
                  <p>{job.company}</p>
                </div>
                <BriefcaseBusiness size={18} />
              </div>
              <span className="experience-type">{job.type}</span>
              <ul className="impact-list content-swap" key={view}>
                {(view === "impact" ? job.impact : job.technical).map(
                  (line) => (
                    <li key={line}>{line}</li>
                  ),
                )}
              </ul>
              {view === "technical" && (
                <div className="tag-row">
                  {job.stack.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {i === 0 && (
                <div className="award-grid">
                  {resume.awards.map((award) => (
                    <div className="award-card" key={award.name}>
                      <div className="award-icon">
                        <Award size={17} />
                      </div>
                      <div>
                        <div className="award-meta mono">
                          {award.date} / RECOGNITION
                        </div>
                        <h4>{award.name}</h4>
                        <p>{award.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
