import { links } from "@/lib/site";
import Icon from "./icon";

export const profileLinks = [
  { href: links.cv, label: "View CV", icon: "cv" },
  { href: links.linkedin, label: "LinkedIn", icon: "linkedin" },
  { href: links.github, label: "GitHub", icon: "github" },
] as const;

export default function ProfileLinks() {
  return (
    <nav className="mel" aria-label="CV and profiles">
      {profileLinks.map(({ href, label, icon }) => (
        <a key={label} href={href}>
          <Icon name={icon} />
          {label}
        </a>
      ))}
    </nav>
  );
}
