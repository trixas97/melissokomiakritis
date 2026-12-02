import FloatingHexagons, { type HexagonCell } from "@/components/shared/FloatingHexagons";
import Reveal from "@/components/shared/Reveal";

type Props = {
  text: string;
  author?: string | null;
  role?: string | null;
};

const CELLS: HexagonCell[] = [
  { className: "-top-14 -left-10 w-64 text-brand-amber opacity-[0.07]" },
  { className: "-bottom-16 -right-8 w-72 text-brand-amber opacity-[0.06]" },
  { className: "top-[16%] right-[10%] w-16 text-brand-amber opacity-[0.12] hex-float" },
  { className: "bottom-[18%] left-[8%] w-10 text-ink opacity-[0.08] hex-float [animation-delay:-3s]" },
  { className: "top-[58%] right-[26%] w-7 text-brand-amber opacity-[0.14] hex-float [animation-delay:-1.5s]" },
  { className: "top-[12%] left-[30%] w-6 text-ink opacity-[0.07] hex-float [animation-delay:-4.5s]" },
];

// Initials for the round avatar, e.g. "Φραγκίσκος Μαραγκουδάκης" → "ΦΜ"
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

// A quote from the beekeeper on an amber honeycomb background.
export default function QueensQuote({ text, author, role }: Props) {
  return (
    <section className="photo-amber relative overflow-hidden py-24 sm:py-32">
      <div className="honeycomb-pattern absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="noise-layer absolute inset-0 pointer-events-none" aria-hidden="true" />
      <FloatingHexagons cells={CELLS} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <figure className="glass-card relative rounded-[2rem] p-8 pt-12 shadow-2xl shadow-shadow/40 sm:p-12 sm:pt-14">
            <div
              className="absolute -top-6 left-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-amber text-[#0c1500] shadow-lg shadow-brand-amber/30"
              aria-hidden="true"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.6 18.5c-1-1.1-1.6-2.3-1.6-4.3 0-3.5 2.5-6.6 6-8.2l.9 1.4c-3.3 1.8-4 4.1-4.2 5.6.5-.3 1.2-.4 1.8-.3 1.8.2 3.2 1.6 3.2 3.4a3.5 3.5 0 01-3.5 3.5c-1 0-2.1-.5-2.6-1.1zm10 0c-1-1.1-1.6-2.3-1.6-4.3 0-3.5 2.5-6.6 6-8.2l.9 1.4c-3.3 1.8-4 4.1-4.2 5.6.5-.3 1.2-.4 1.8-.3 1.8.2 3.2 1.6 3.2 3.4a3.5 3.5 0 01-3.5 3.5c-1 0-2.1-.5-2.6-1.1z" />
              </svg>
            </div>

            <blockquote className="text-xl sm:text-2xl font-medium italic leading-relaxed sm:leading-snug text-fg">
              «{text}»
            </blockquote>

            {author && (
              <figcaption className="mt-8 flex items-center gap-4 border-t border-brand-amber/25 pt-6">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-base font-bold text-brand-amber shadow"
                  aria-hidden="true"
                >
                  {initialsOf(author)}
                </span>
                <span>
                  <span className="block text-base sm:text-lg font-bold text-fg">{author}</span>
                  {role && <span className="block text-xs sm:text-sm font-medium text-fg-muted">{role}</span>}
                </span>
              </figcaption>
            )}
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
