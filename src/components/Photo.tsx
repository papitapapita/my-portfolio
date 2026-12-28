import Image from "next/image";

export function Photo({ alt }: { alt: string }) {
  return (
    <div className="relative w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] xl:w-[506px] xl:h-[506px]">
      <Image
        src="/photo.webp"
        alt={alt}
        fill
        priority
        sizes="(min-width: 1280px) 506px, (min-width: 640px) 300px, 200px"
        className="object-contain mix-blend-luminosity"
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        fill="transparent"
        viewBox="0 0 506 506"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="photo-ring"
          cx="253"
          cy="253"
          r="250"
          stroke="#00ff99"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
