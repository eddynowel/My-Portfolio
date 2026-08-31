export default function ResumePage() {
  return (
    <div className="site-shell">
      <section className="page-hero">
        <span className="section-heading__eyebrow">Resume</span>
        <h1>Product design experience summarized for fast review.</h1>
        <p className="lead">
          A quick snapshot of role focus, strengths, and the kinds of teams where I do my
          best work.
        </p>
        <div className="button-row">
          <a className="button" href="/Almonia_Eddie_Noel_Resume.pdf">
            Download PDF
          </a>
        </div>
      </section>

      <section className="section resume-grid">
        <article className="resume-summary">
          <h2>Profile</h2>
          <p>
            UI/UX Designer and Front-end Developer with hands-on experience designing and
            building production-ready web and mobile applications, responsive interfaces,
            dashboards, and design systems. I bridge the gap between design and
            implementation through strong Figma practice and React, Next.js, TypeScript,
            Tailwind CSS, and AI-assisted development workflows.
          </p>
        </article>

        <article className="resume-summary">
          <h2>Strengths</h2>
          <ul>
            <li>UI/UX design, wireframing, prototyping, and user flows</li>
            <li>Responsive web and mobile interface design</li>
            <li>Design systems, reusable components, and visual consistency</li>
            <li>Front-end development with React, Next.js, TypeScript, and Tailwind CSS</li>
            <li>UI QA, visual QA, responsive testing, and developer handoff</li>
            <li>Stakeholder collaboration, design feedback, and requirements gathering</li>
          </ul>
        </article>

        <article className="resume-summary">
          <h2>Recent roles</h2>
          <ul>
            <li>Experience Engineer, medCX Philippines, Jun 2023 - Present</li>
            <li>Junior Experience Engineer, Skunkworks, Mar 2023 - May 2023</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
