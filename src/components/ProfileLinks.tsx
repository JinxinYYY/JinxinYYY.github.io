import { ArrowUpRight, GraduationCap, Linkedin, Mail } from "lucide-react";

const profiles = [
  { icon: Mail, label: "Email", href: "mailto:el23jy2@leeds.ac.uk", detail: "el23jy2@leeds.ac.uk" },
  { icon: GraduationCap, label: "Google Scholar", href: "https://scholar.google.com/citations?user=qhyUFogAAAAJ&hl=zh-CN", detail: "Publications and citations" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jinxin-yang-1728aa373/", detail: "Professional profile" },
];

export function ProfileLinks({ expanded = false }: { expanded?: boolean }) {
  return (
    <ul className={expanded ? "directory" : "profiles"}>
      {profiles.map(({ icon: Icon, label, href, detail }) => (
        <li key={href}>
          <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">
            <Icon size={expanded ? 22 : 17} aria-hidden="true" />
            <span>{label}</span>
            {expanded && <><span className="detail">{detail}</span><ArrowUpRight size={18} /></>}
          </a>
        </li>
      ))}
    </ul>
  );
}
