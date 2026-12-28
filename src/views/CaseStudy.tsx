import Image from "next/image";
import Link from "next/link";
import { BsArrowLeft, BsArrowUpRight } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content";
import { localePath, miRedControl, type Locale } from "@/content/site";

const stack = [
  "TypeScript",
  "Node.js",
  "Express 5",
  "PostgreSQL",
  "Prisma",
  "Next.js",
  "Jest",
  "Docker",
  "GitHub Actions",
];

// Position of the decision that the 41 → 1 figure illustrates
const ALERT_DECISION = 1;

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-4 text-white/80 leading-relaxed max-w-[70ch]">
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

export function CaseStudy({ locale }: { locale: Locale }) {
  const { caseStudy, newTab } = getContent(locale);

  return (
    <article className="container mx-auto px-6 xl:px-8 py-8 max-w-[1100px]">
      <Link
        href={localePath(locale, "/work")}
        className="inline-flex items-center gap-2 text-white/80 hover:text-accent transition-colors mb-8"
      >
        <BsArrowLeft aria-hidden="true" />
        {caseStudy.back}
      </Link>

      <p className="text-accent">{caseStudy.eyebrow}</p>
      <h1 className="h2 mb-5">{caseStudy.title}</h1>
      <p className="text-lg xl:text-xl leading-relaxed max-w-[60ch] mb-8">
        {caseStudy.summary}
      </p>

      <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 mb-10">
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {caseStudy.facts.map((fact) => (
            <div key={fact.name}>
              <dt className="text-white/70 text-sm leading-snug">
                {fact.name}
              </dt>
              <dd className="font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Button asChild variant="outline" size="md" className="self-start">
          <a
            href={miRedControl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${caseStudy.visit} ${newTab}`}
          >
            {caseStudy.visit}
            <BsArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>

      <figure className="mb-16">
        <Image
          src="/assets/work/mi-red-control.webp"
          width={1200}
          height={800}
          priority
          alt={caseStudy.imageAlt}
          className="w-full h-auto rounded border border-white/10"
        />
        <figcaption className="text-white/70 text-sm mt-3">
          {caseStudy.imageCaption}
        </figcaption>
      </figure>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <section>
          <h2 className="text-3xl font-bold leading-tight mb-5">
            {caseStudy.problemTitle}
          </h2>
          <Paragraphs items={caseStudy.problem} />
        </section>
        <section>
          <h2 className="text-3xl font-bold leading-tight mb-5">
            {caseStudy.solutionTitle}
          </h2>
          <Paragraphs items={caseStudy.solution} />
        </section>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold leading-tight mb-8">
          {caseStudy.decisionsTitle}
        </h2>
        <div className="flex flex-col gap-6">
          {caseStudy.decisions.map((decision, index) => (
            <section
              key={decision.title}
              className="bg-[#121c4d] rounded p-6 xl:p-10"
            >
              <h3 className="text-xl xl:text-2xl font-semibold leading-snug mb-5">
                {decision.title}
              </h3>
              {index === ALERT_DECISION && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <dt className="text-white/70">{caseStudy.alertBefore}</dt>
                    <dd className="leading-snug">
                      <span className="block text-6xl font-extrabold leading-tight">
                        41
                      </span>
                      {caseStudy.alertBeforeText}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-white/70">{caseStudy.alertAfter}</dt>
                    <dd className="leading-snug">
                      <span className="block text-6xl font-extrabold leading-tight text-accent">
                        1
                      </span>
                      {caseStudy.alertAfterText}
                    </dd>
                  </div>
                </dl>
              )}
              <Paragraphs items={decision.paragraphs} />
            </section>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-bold leading-tight mb-8">
          {caseStudy.resultsTitle}
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {caseStudy.results.map((result) => (
            <div key={result.label} className="flex flex-col-reverse justify-end">
              <dt className="text-white/80 leading-snug max-w-[34ch]">
                {result.label}
              </dt>
              <dd className="text-4xl xl:text-5xl font-extrabold leading-tight text-accent">
                {result.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-white/20 pt-10 pb-8">
        <h2 className="text-2xl font-bold leading-tight mb-3">
          {caseStudy.stackTitle}
        </h2>
        <p className="text-accent leading-relaxed mb-6">{stack.join(", ")}</p>
        <p className="text-white/80 leading-relaxed mb-8">
          {caseStudy.privateNote}
        </p>
        <Button asChild size="md">
          <Link href={localePath(locale, "/contact")}>{caseStudy.contact}</Link>
        </Button>
      </section>
    </article>
  );
}
