import { jobs } from "@/lib/profile";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <h2 className="big rise">Where I&apos;ve worked</h2>
        <div className="road">
          <svg aria-hidden="true">
            <path fill="none" stroke="var(--line)" strokeWidth="4" />
            <path
              className="drawn"
              fill="none"
              stroke="var(--pop)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g className="dot">
              <circle r="19" fill="var(--pop)" />
              <circle r="7" fill="var(--bg)" />
            </g>
          </svg>
          {jobs.map(({ title, company, dates, text }) => (
            <article key={title} className="stop">
              <h3>{title}</h3>
              <p className="at">
                {company}, {dates}
              </p>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
