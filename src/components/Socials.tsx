import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { gitHub, linkedIn, youTube } from "@/content/site";

const socialMedia = [
  { name: "GitHub", path: gitHub, icon: <FaGithub aria-hidden="true" /> },
  { name: "LinkedIn", path: linkedIn, icon: <FaLinkedin aria-hidden="true" /> },
  { name: "YouTube", path: youTube, icon: <FaYoutube aria-hidden="true" /> },
];

export function Socials({ newTab }: { newTab: string }) {
  return (
    <ul className="flex gap-6 justify-center xl:justify-start">
      {socialMedia.map((social) => (
        <li key={social.name}>
          <a
            href={social.path}
            aria-label={`${social.name} ${newTab}`}
            className="w-11 h-11 border border-accent rounded-full flex justify-center items-center text-accent hover:bg-accent hover:text-primary transition-colors duration-200"
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
