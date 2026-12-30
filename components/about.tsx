import { facts, statement } from "@/lib/profile";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <h2 className="vh">About me</h2>
        <p className="say">{statement}</p>
        <div className="facts">
          {facts.map(({ title, detail }) => (
            <div key={title}>
              <strong>{title}</strong>
              {detail}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
