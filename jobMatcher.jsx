import React, { useState } from "react";
import "./styles/jobmatcher.css";

function JobMatcher() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("Fresher");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const jobs = [
    {
      title: "Frontend Developer",
      skills: ["html", "css", "javascript", "react"],
      description: "Build responsive websites and user interfaces.",
    },
    {
      title: "Data Analyst",
      skills: ["python", "excel", "sql", "power bi", "statistics"],
      description: "Analyze data and create reports and dashboards.",
    },
    {
      title: "Python Developer",
      skills: ["python", "django", "flask", "api"],
      description: "Develop applications and backend services using Python.",
    },
    {
      title: "Full Stack Developer",
      skills: ["html", "css", "javascript", "react", "node", "mongodb"],
      description: "Work on frontend and backend development.",
    },
    {
      title: "UI/UX Designer",
      skills: ["figma", "design", "wireframing", "prototyping"],
      description: "Design user-friendly digital experiences.",
    },
    {
      title: "SQL Developer",
      skills: ["sql", "database", "mysql", "postgresql"],
      description: "Manage databases and write SQL queries.",
    },
  ];

  const findJobs = (event) => {
    event.preventDefault();

    const userSkills = skills
      .toLowerCase()
      .split(/[,;\n]+/)
      .map((skill) => skill.trim())
      .filter(Boolean);

    setSearched(true);

    if (userSkills.length === 0) {
      setResults([]);
      return;
    }

    const matchedJobs = jobs
      .map((job) => {
        const matchedSkills = job.skills.filter((skill) =>
          userSkills.some(
            (userSkill) =>
              userSkill === skill ||
              userSkill.includes(skill) ||
              skill.includes(userSkill)
          )
        );

        return {
          ...job,
          matchedSkills,
          score: Math.round(
            (matchedSkills.length / job.skills.length) * 100
          ),
        };
      })
      .filter((job) => job.score > 0)
      .sort((a, b) => b.score - a.score);

    setResults(matchedJobs);
  };

  return (
    <main className="jm-page">
      {/* Page Heading */}
      <header className="jm-header">
        <span className="jm-eyebrow">CAREER INTELLIGENCE</span>

        <h1>
          AI Job <span>Matcher</span>
        </h1>

        <p>
          Discover job roles that match your skills and experience.
        </p>
      </header>

      {/* Job Search Form */}
      <form className="jm-form" onSubmit={findJobs}>
        <label htmlFor="jm-skills">Enter Your Skills</label>

        <textarea
          id="jm-skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="Python, Excel, SQL, Power BI"
          rows="4"
          required
        />

        <label htmlFor="jm-experience">Experience Level</label>

        <select
          id="jm-experience"
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
        >
          <option>Fresher</option>
          <option>0-2 Years</option>
          <option>2-5 Years</option>
          <option>5+ Years</option>
        </select>

        <button type="submit" className="jm-primary-btn">
          Find Matching Jobs <span aria-hidden="true">→</span>
        </button>
      </form>

      {/* Job Results */}
      <section className="jm-results">
        <h2>Recommended Job Roles</h2>

        {!searched ? (
          <div className="jm-empty">
            <h3>Your career matches will appear here.</h3>
            <p>
              Enter your skills separated by commas and click Find
              Matching Jobs.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="jm-empty">
            <h3>No matching roles found yet.</h3>
            <p>
              Try adding relevant skills such as Python, Excel, SQL,
              JavaScript, React, or HTML.
            </p>
          </div>
        ) : (
          <div className="jm-grid">
            {results.map((job) => (
              <article className="jm-card" key={job.title}>
                <div className="jm-card-top">
                  <span className="jm-icon">💼</span>
                  <span className="jm-score">
                    {job.score}% skill match
                  </span>
                </div>

                <h3>{job.title}</h3>
                <p>{job.description}</p>

                <div className="jm-skill-list">
                  {job.matchedSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <p className="jm-experience">
                  Selected experience: {experience}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="jm-disclaimer">
        These matches are estimates based on skill overlap, not
        guaranteed job eligibility or actual hiring results.
      </p>
    </main>
  );
}

export default JobMatcher;