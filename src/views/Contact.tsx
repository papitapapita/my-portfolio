import { FaEnvelope, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { ContactForm } from "@/components/ContactForm";
import { getContent } from "@/content";
import { email, linkedIn, type Locale } from "@/content/site";

export function Contact({ locale }: { locale: Locale }) {
  const { contact, services, newTab } = getContent(locale);

  const info = [
    {
      icon: FaEnvelope,
      title: contact.infoEmail,
      text: email,
      href: `mailto:${email}`,
      external: false,
    },
    {
      icon: FaLinkedin,
      title: contact.infoLinkedIn,
      text: "in/jonathan-olivos",
      href: linkedIn,
      external: true,
    },
    {
      icon: FaMapMarkerAlt,
      title: contact.infoLocation,
      text: contact.location,
      href: "",
      external: false,
    },
  ];

  return (
    <div className="container mx-auto px-6 xl:px-8 py-6 grid grid-cols-1 xl:grid-cols-[3fr_2fr] gap-12">
      <div className="p-6 sm:p-10 bg-[#121c4d] rounded">
        <h1 className="text-4xl text-accent leading-tight mb-4">
          {contact.title}
        </h1>
        <p className="text-white/80 leading-relaxed mb-8">{contact.intro}</p>
        <ContactForm text={contact} services={services.items} />
      </div>
      <ul className="flex flex-col gap-8 xl:justify-center">
        {info.map(({ icon: Icon, title, text, href, external }) => (
          <li key={title} className="flex items-center gap-5">
            <div className="w-[52px] h-[52px] shrink-0 bg-[#121c4d] text-accent rounded flex items-center justify-center text-2xl">
              <Icon aria-hidden="true" />
            </div>
            <div className="min-w-0 leading-snug">
              <p className="text-white/70">{title}</p>
              {href ? (
                <a
                  href={href}
                  className="break-words text-sm sm:text-base underline underline-offset-4 decoration-white/40 hover:text-accent"
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": `LinkedIn: ${text} ${newTab}`,
                  })}
                >
                  {text}
                </a>
              ) : (
                <p>{text}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
