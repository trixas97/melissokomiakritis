import Image from "next/image";
import type { ImageSource } from "@/lib/media";
import ParallaxLayer from "@/components/shared/ParallaxLayer";

type Props = {
  title: string;
  description?: string | null;
  image: ImageSource | null; // null → plain dark background until a photo is uploaded
  interestLabel: string;
  typesLabel: string;
};

// Full-screen photo under the navbar with the title, a short description and
// two buttons that jump down the page: to the interest form and to the queen
// types. White text in both themes, since it sits on a photo.
export default function QueensHero({ title, description, image, interestLabel, typesLabel }: Props) {
  return (
    // Height = screen minus the sticky navbar (h-20 + 1px bottom border)
    <section className="relative flex min-h-[calc(100svh-81px)] items-center overflow-hidden bg-brand-dark">
      {image && (
        <ParallaxLayer className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: image.focus }}
          />
        </ParallaxLayer>
      )}

      {/* Even scrim on phones; darkest behind the text on the left from lg up */}
      <div
        className="absolute inset-0 pointer-events-none bg-black/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/80 lg:via-black/50 lg:to-black/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1
            className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-white"
            style={{ textShadow: "0 2px 24px rgba(0,0,0,0.35)" }}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white/80">{description}</p>
          )}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#interest"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-amber px-8 py-3.5 text-sm font-semibold text-[#0c1500] shadow-2xl shadow-brand-amber/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-amber-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber/60"
            >
              <ClipboardIcon />
              {interestLabel}
            </a>
            <a
              href="#types"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <LayersIcon />
              {typesLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClipboardIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg className="h-4 w-4 text-brand-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5" />
    </svg>
  );
}
