interface StatsProps {
  title: string;
  stats: { value: string; label: string }[];
}

export function Stats({ title, stats }: StatsProps) {
  return (
    <section
      aria-label={title}
      className="container mx-auto px-6 xl:px-8 pt-4 pb-12"
    >
      <dl className="grid grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="leading-snug text-white/80 max-w-[200px]">
              {stat.label}
            </dt>
            <dd className="text-3xl sm:text-4xl xl:text-5xl font-extrabold whitespace-nowrap leading-tight">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
