import Link from "next/link";
import { contactEmail, links, person } from "@/lib/site";
import ContactForm from "./contact-form";
import ProfileLinks from "./profile-links";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap in">
        <div>
          <h2 className="h2c">Let&apos;s build something</h2>
          <a className="mail" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <ProfileLinks />
        </div>
        <ContactForm />
      </div>
      <footer className="wrap foot">
        <span>
          © {new Date().getFullYear()} {person.name}
        </span>
        <Link href="/about">Questions about me</Link>
        <a href={links.instagram}>System design videos</a>
      </footer>
    </section>
  );
}
