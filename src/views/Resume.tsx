import { FaBroadcastTower, FaNetworkWired } from "react-icons/fa";
import { FaLayerGroup } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiGithubactions,
  SiJest,
  SiMikrotik,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiTypescript,
  SiUbiquiti,
} from "react-icons/si";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { getContent } from "@/content";
import type { Locale } from "@/content/site";

function Intro({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <h2 className="text-3xl xl:text-4xl font-bold leading-tight">{title}</h2>
      <p className="max-w-[640px] text-white/70 leading-relaxed">{text}</p>
    </div>
  );
}

const cardStyles = "bg-[#121c4d] p-6 xl:p-8 rounded";

export function Resume({ locale }: { locale: Locale }) {
  const { resume } = getContent(locale);
  const { experience, education, skills, about } = resume;

  const groups = [
    {
      title: skills.software,
      items: [
        { icon: SiTypescript, name: "TypeScript" },
        { icon: SiNodedotjs, name: "Node.js" },
        { icon: SiExpress, name: "Express 5" },
        { icon: SiPostgresql, name: "PostgreSQL" },
        { icon: SiPrisma, name: "Prisma" },
        { icon: SiNextdotjs, name: "Next.js" },
        { icon: SiJest, name: "Jest" },
        { icon: SiDocker, name: "Docker" },
        { icon: SiGithubactions, name: "GitHub Actions" },
        { icon: FaLayerGroup, name: skills.architecture },
      ],
    },
    {
      title: skills.network,
      items: [
        { icon: SiMikrotik, name: "MikroTik" },
        { icon: SiUbiquiti, name: "Ubiquiti" },
        { icon: FaBroadcastTower, name: "Mimosa" },
        { icon: FaNetworkWired, name: skills.failover },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-6 xl:px-8 py-8 xl:py-12">
      <h1 className="sr-only">{resume.title}</h1>
      <Tabs
        defaultValue="experience"
        className="flex flex-col xl:flex-row gap-10 xl:gap-[60px]"
      >
        <TabsList className="grid grid-cols-2 xl:flex xl:flex-col xl:justify-start w-full xl:max-w-[300px] gap-3 xl:gap-6 p-0">
          <TabsTrigger value="experience">
            {resume.tabs.experience}
          </TabsTrigger>
          <TabsTrigger value="education">{resume.tabs.education}</TabsTrigger>
          <TabsTrigger value="skills">{resume.tabs.skills}</TabsTrigger>
          <TabsTrigger value="about">{resume.tabs.about}</TabsTrigger>
        </TabsList>
        <div className="w-full">
          <TabsContent value="experience">
            <Intro title={experience.title} text={experience.description} />
            <ul className="flex flex-col gap-6">
              {experience.items.map((item) => (
                <li key={item.position} className={cardStyles}>
                  <p className="text-accent">{item.duration}</p>
                  <h3 className="text-xl leading-snug font-semibold">
                    {item.position}
                  </h3>
                  <p className="text-white/70">{item.company}</p>
                  {item.points.length > 0 && (
                    <ul className="mt-3 pl-5 list-disc marker:text-accent flex flex-col gap-2 leading-relaxed text-white/90">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="education">
            <Intro title={education.title} text={education.description} />
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {education.items.map((item) => (
                <li key={item.degree} className={cardStyles}>
                  <p className="text-accent">{item.duration}</p>
                  <h3 className="text-xl leading-snug font-semibold">
                    {item.degree}
                  </h3>
                  <p className="text-white/70">{item.institution}</p>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="skills">
            <Intro title={skills.title} text={skills.description} />
            {groups.map((group) => (
              <section key={group.title} className="mb-10">
                <h3 className="h3 mb-4">{group.title}</h3>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {group.items.map(({ icon: Icon, name }) => (
                    <li
                      key={name}
                      className="bg-[#121c4d] rounded min-h-[130px] p-4 flex flex-col justify-center items-center gap-3 text-center"
                    >
                      <Icon aria-hidden="true" className="text-5xl" />
                      <span className="leading-tight">{name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </TabsContent>
          <TabsContent value="about">
            <Intro title={about.title} text={about.description} />
            <dl className="max-w-[640px]">
              {about.info.map((item) => (
                <div
                  key={item.name}
                  className="py-3 border-b border-white/10 last:border-b-0 sm:flex"
                >
                  <dt className="text-white/70 sm:w-40 shrink-0">
                    {item.name}
                  </dt>
                  <dd className="break-words min-w-0">{item.value}</dd>
                </div>
              ))}
            </dl>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
