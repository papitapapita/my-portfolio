import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import { Photo } from "@/components/Photo";
import { Socials } from "@/components/Socials";
import { Stats } from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/content/site";

export function Home({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { home } = content;

  return (
    <>
      <div className="container mx-auto px-6 xl:px-8 flex flex-col xl:flex-row items-center justify-between gap-6 xl:gap-10 xl:pt-4 pb-12">
        <div className="text-center xl:text-left order-2 xl:order-none xl:max-w-[680px]">
          <p className="text-lg xl:text-xl leading-snug">{home.role}</p>
          <h1 className="h1 my-5">
            <span className="block">{home.hello} </span>
            <span className="block text-accent">Jonathan Olivos</span>
          </h1>
          <p className="max-w-[600px] mb-4 text-lg leading-relaxed text-white/90 mx-auto xl:mx-0">
            {home.pitchStart}
            <strong className="text-accent">{home.pitchStrong}</strong>
            {home.pitchEnd}
          </p>
          <p className="mb-8 text-white/70 leading-relaxed">{home.facts}</p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 items-stretch sm:items-center justify-center xl:justify-start mb-8">
            <Button asChild size="md">
              <Link href={localePath(locale, "/work/mi-red-control")}>
                {home.caseStudy}
              </Link>
            </Button>
            <Button asChild variant="outline" size="md">
              <a href={content.cvFile} download>
                {home.cv}
                <FiDownload aria-hidden="true" className="text-xl" />
              </a>
            </Button>
            <Button asChild variant="outline" size="md">
              <Link href={localePath(locale, "/contact")}>{home.contact}</Link>
            </Button>
          </div>
          <Socials newTab={content.newTab} />
        </div>
        <div className="order-1 xl:order-none">
          <Photo alt={home.photoAlt} />
        </div>
      </div>
      <Stats title={home.statsTitle} stats={content.stats} />
    </>
  );
}
