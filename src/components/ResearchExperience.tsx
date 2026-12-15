import { education, experiences } from "../data/portfolio";

const companyLogo = "https://companieslogo.com/img/orig/000783.SZ-3fdf0646.png?t=1750223651";

function institutionLogo(institution: string) {
  if (institution.includes("Leeds")) {
    return "/logos/leeds-tower.svg";
  }
  if (institution.includes("Irvine")) {
    return "/logos/uci.png";
  }
  if (institution.includes("Santa Cruz")) {
    return "/logos/ucsc.jpg";
  }
  return "/logos/swjtu.png";
}

function Logo({ name }: { name: string }) {
  return (
    <div className="institution-mark">
      <img src={institutionLogo(name)} alt="" loading="lazy" width="56" height="56" />
    </div>
  );
}

export function ResearchExperience() {
  return (
    <div className="wrap page" id="experience">
      <div className="page-head">
        <h1>Experience</h1>
        <nav className="jump" aria-label="Experience sections">
          <a href="#research">Research</a>
          <a href="#industry">Industry</a>
          <a href="#education">Education</a>
        </nav>
      </div>

      <section id="research">
        <h2 className="group-title">Research Experience</h2>
        {experiences.map((item) => (
          <article className="entry" key={item.institution}>
            <Logo name={item.institution} />
            <h3>{item.institution}</h3>
            <p className="period">{item.period}</p>
            <p className="role">{item.role}</p>
            <div className="facts">
              <p>{item.researchArea}</p>
              <p className="supervisors">
                {item.supervisors.length > 1 ? "Supervisors" : "Supervisor"}{" · "}
                {item.supervisors.map((supervisor, index) => (
                  <span key={supervisor.name}>
                    {index > 0 && " and "}
                    <a href={supervisor.url} target="_blank" rel="noreferrer">{supervisor.name}</a>
                  </span>
                ))}
              </p>
            </div>
          </article>
        ))}
      </section>

      <section id="industry">
        <h2 className="group-title">Industry Experience</h2>
        <article className="entry">
          <div className="institution-mark">
            <img
              className="company-logo"
              alt=""
              width="44"
              height="44"
              referrerPolicy="no-referrer"
              src={import.meta.env.DEV ? companyLogo : "/logos/changjiang.png"}
              onError={({ currentTarget }) => {
                if (currentTarget.src !== companyLogo) currentTarget.src = companyLogo;
              }}
            />
          </div>
          <h3>Changjiang Securities</h3>
          <p className="period"><time dateTime="2026-12">2026.12</time>–Present</p>
          <p className="role">Low-Latency Trading Systems Engineering Intern (C++)</p>
        </article>
      </section>

      <section id="education">
        <h2 className="group-title">Education</h2>
        {education.map((item) => (
          <article className="entry" key={item.institution}>
            <Logo name={item.institution} />
            <h3>{item.institution}</h3>
            <p className="period">{item.period}</p>
            <p className="role">Undergraduate</p>
            <div className="facts">
              <p>{item.degree}</p>
              {item.gpa && <p>GPA {item.gpa}</p>}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
