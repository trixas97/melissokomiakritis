import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/queens/Eyebrow";
import type { ImageSource } from "@/lib/media";
import { toParagraphs } from "@/lib/text";

type Props = {
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  image: ImageSource | null; // null → an empty tinted frame until a photo is uploaded
};

// The story of the queen rearing: one card with the text on the left and the
// photo on the right, split by a thin amber rule from lg up. Stacks
// text-then-photo on small screens.
export default function QueensStory({ eyebrow, title, description, image }: Props) {
  const paragraphs = toParagraphs(description);
  if (!title && paragraphs.length === 0) return null;

  return (
    <section id="story" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        {/* No items-center: both columns stretch, so the rule spans the whole card */}
        <div className="grid gap-10 rounded-[2rem] border border-ink/10 bg-ink/[0.03] p-6 sm:p-10 lg:grid-cols-12 lg:gap-0 lg:p-14 light:bg-white light:shadow-xl light:shadow-shadow/10">
          <div className="flex flex-col justify-center lg:col-span-7 lg:pr-14">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-fg">{title}</h2>
            )}
            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-fg-soft">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-brand-amber/40 lg:pl-14">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ink/[0.06] lg:aspect-[4/5]">
              {image && (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  style={{ objectPosition: image.focus }}
                />
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
