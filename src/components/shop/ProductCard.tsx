import Image from "next/image";
import { getTranslations } from "next-intl/server";
import ReserveButton from "@/components/shop/ReserveButton";
import { resolveImage } from "@/lib/media";
import type { Product } from "@/payload-types";

type Props = {
  product: Product;
  accent?: boolean; // filled amber Reserve button
};

// One product as a card: photo with the availability chip and the name over
// it, then the description, the key features and the price with a button
// that preselects the product in the order form.
export default async function ProductCard({ product, accent = false }: Props) {
  const t = await getTranslations("shop");
  const image = resolveImage(product.image);
  const features = product.features ?? [];
  const price =
    product.priceHidden || product.price == null ? t("price_hidden") : t("price_from", { price: product.price });

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-[2rem] border-2 border-ink/10 bg-ink/[0.03] shadow-xl shadow-shadow/20 transition-all duration-300 hover:border-brand-amber/70 hover:shadow-2xl light:bg-white">
      <div className="relative h-64 w-full overflow-hidden bg-brand-dark sm:h-72">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: image.focus }}
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          aria-hidden="true"
        />

        {product.availabilityLabel && (
          <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/[0.2] bg-black/[0.35] px-3.5 py-1.5 text-xs font-semibold text-brand-amber backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-amber" aria-hidden="true" />
            {product.availabilityLabel}
          </span>
        )}

        <div className="absolute inset-x-6 bottom-5">
          {product.scientificName && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-amber italic">
              {product.scientificName}
            </p>
          )}
          <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-white">{product.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex-1">
          {product.description && (
            <p className="text-sm sm:text-base leading-relaxed text-fg-soft">{product.description}</p>
          )}

          {features.length > 0 && (
            <div className="mt-7">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-fg-faint">{t("features_heading")}</h4>
              <ul className="mt-4 space-y-3">
                {features.map((feature) => (
                  <li key={feature.id ?? feature.title} className="flex items-start gap-3 text-sm text-fg-soft">
                    <CheckIcon />
                    <span>
                      <strong className="font-semibold text-fg">{feature.title}</strong>
                      {feature.text && ` ${feature.text}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
          <div>
            <span className="block text-xs text-fg-muted">{t("price_label")}</span>
            <span className="text-base font-bold text-fg">{price}</span>
          </div>
          <ReserveButton productId={product.id} label={t("reserve_button")} accent={accent} />
        </div>
      </div>
    </article>
  );
}

function CheckIcon() {
  return (
    <span
      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-amber/15 text-accent"
      aria-hidden="true"
    >
      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}
