import Link from "next/link";
import { BsArrowDownRight } from "react-icons/bs";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/content/site";

export function Services({ locale }: { locale: Locale }) {
  const { services } = getContent(locale);

  return (
    <div className="container mx-auto px-6 xl:px-8 py-8 xl:py-12">
      <h1 className="h2 mb-12">{services.title}</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-[60px]">
        {services.items.map((service, index) => (
          <li key={service.id} className="flex flex-col gap-6 group">
            <div className="flex justify-between items-center w-full">
              <span
                aria-hidden="true"
                className="text-5xl font-extrabold text-outline text-transparent group-hover:[--outline-color:#00ff99] transition-all duration-300"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <Link
                href={localePath(locale, "/contact")}
                aria-label={`${services.ask} ${service.title}`}
                className="flex justify-center items-center w-[60px] h-[60px] rounded-full bg-white group-hover:bg-accent transition-all duration-300 hover:-rotate-45"
              >
                <BsArrowDownRight
                  aria-hidden="true"
                  className="text-primary text-3xl"
                />
              </Link>
            </div>
            <h2 className="text-3xl xl:text-4xl font-bold leading-tight text-balance group-hover:text-accent transition-colors duration-300">
              {service.title}
            </h2>
            <p className="text-white/70 leading-relaxed">
              {service.description}
            </p>
            <div className="border-b border-white/20 w-full mt-auto"></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
