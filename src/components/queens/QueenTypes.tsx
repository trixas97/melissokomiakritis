import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/queens/Eyebrow";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/payload-types";

type Props = {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  note?: string | null;
  products: Product[];
};

// The queen breeds on sale: a centred heading, then one card per active
// "Queen bees" product, two per row, and an optional note under them.
export default function QueenTypes({ eyebrow, title, description, note, products }: Props) {
  if (products.length === 0) return null;

  return (
    <section id="types" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          {eyebrow && <Eyebrow centered>{eyebrow}</Eyebrow>}
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-fg">{title}</h2>
          {description && <p className="mt-5 text-base sm:text-lg leading-relaxed text-fg-soft">{description}</p>}
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {products.map((product, index) => (
            <Reveal key={product.id} className="flex">
              <ProductCard product={product} accent={index % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {note && (
          <Reveal className="mt-10 flex items-start gap-3 rounded-2xl border border-brand-amber/30 bg-brand-amber/[0.08] p-5 text-sm text-fg-soft">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-4m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>{note}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
