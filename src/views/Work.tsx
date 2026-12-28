import Image from "next/image";
import Link from "next/link";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import {
  gitHub,
  localePath,
  miRedControl,
  type Locale,
} from "@/content/site";

export function Work({ locale }: { locale: Locale }) {
  const { work, newTab } = getContent(locale);

  const projects = [
    {
      title: "Mi Red Control",
      ...work.projects.miRedControl,
      stack: ["TypeScript", "Node.js", "Express 5", "PostgreSQL", "Next.js"],
      image: "/assets/work/mi-red-control.webp",
      caseStudy: localePath(locale, "/work/mi-red-control"),
      live: miRedControl,
      // The repository is private: only the public product site is linked
      code: "",
    },
    {
      title: "Road Trip Planner",
      ...work.projects.roadTrip,
      stack: ["HTML", "CSS", "JavaScript", "Leaflet"],
      image: "/assets/work/road-trip-planner.webp",
      caseStudy: "",
      live: "",
      code: `${gitHub}/road-trip-planner`,
    },
    {
      title: "To-Do App",
      ...work.projects.toDo,
      stack: ["React", "TypeScript", "Vite"],
      image: "/assets/work/to-do-react.webp",
      caseStudy: "",
      live: "",
      code: `${gitHub}/to-do-react`,
    },
  ];

  return (
    <div className="container mx-auto px-6 xl:px-8 py-8 xl:py-12">
      <h1 className="h2 mb-12">{work.title}</h1>
      <ul className="flex flex-col gap-20">
        {projects.map((project, index) => (
          <li
            key={project.title}
            className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-12 items-center"
          >
            <div className="flex flex-col gap-5 order-2 xl:order-none">
              <p
                aria-hidden="true"
                className="text-7xl leading-none font-extrabold text-transparent text-outline"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h2 className="text-3xl xl:text-[42px] font-bold leading-tight">
                  {project.title}
                </h2>
                <p className="text-accent leading-snug mt-1">
                  {project.category}
                </p>
              </div>
              <p className="text-white/70 leading-relaxed">
                {project.description}
              </p>
              <p className="text-accent leading-relaxed">
                {project.stack.join(", ")}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {project.caseStudy && (
                  <Button asChild size="md">
                    <Link href={project.caseStudy}>{work.readCase}</Link>
                  </Button>
                )}
                {project.live && (
                  <Button asChild variant="outline" size="md">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${work.live}: ${project.title} ${newTab}`}
                    >
                      {work.live}
                      <BsArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                )}
                {project.code && (
                  <Button asChild variant="outline" size="md">
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${work.code}: ${project.title} ${newTab}`}
                    >
                      {work.code}
                      <BsGithub aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <Image
              src={project.image}
              width={1200}
              height={800}
              priority={index === 0}
              className="w-full h-auto rounded border border-white/10"
              alt={`${project.title}, ${work.screenshot}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
