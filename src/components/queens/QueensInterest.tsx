import { getTranslations } from "next-intl/server";
import FloatingHexagons, { type HexagonCell } from "@/components/shared/FloatingHexagons";
import SectionFade from "@/components/shared/SectionFade";
import OrderForm from "@/components/shop/OrderForm";

type Props = {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  formTitle: string;
  formDescription?: string | null;
  phone?: string | null;
  email?: string | null;
  products: { id: number; name: string }[];
};

const CELLS: HexagonCell[] = [
  { className: "-right-16 -bottom-16 w-[26rem] text-ink opacity-[0.05]" },
  { className: "top-[14%] left-[46%] w-10 text-brand-amber opacity-[0.1] hex-float" },
];

// The closing call to action: why to order early and how to reach us on the
// left, the order form on the right. The hero's first button jumps here.
export default async function QueensInterest(props: Props) {
  const { eyebrow, title, description, formTitle, formDescription, phone, email, products } = props;
  const t = await getTranslations("order_form");

  return (
    <section id="interest" className="photo-forest relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="noise-layer absolute inset-0 pointer-events-none" aria-hidden="true" />
      <FloatingHexagons cells={CELLS} />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {eyebrow && (
            <span className="inline-block rounded-md bg-brand-amber/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </span>
          )}
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-fg">{title}</h2>
          {description && (
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-fg-soft">{description}</p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {phone && <ContactPill href={`tel:${phone.replace(/[^\d+]/g, "")}`} label={t("phone")} value={phone} icon="phone" />}
            {email && <ContactPill href={`mailto:${email}`} label={t("email")} value={email} icon="email" />}
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-6 shadow-2xl shadow-shadow/40 sm:p-8 lg:col-span-5">
          <h3 className="text-xl sm:text-2xl font-bold text-fg">{formTitle}</h3>
          {formDescription && <p className="mt-2 text-sm text-fg-muted">{formDescription}</p>}
          <div className="mt-6">
            <OrderForm products={products} />
          </div>
        </div>
      </div>

      <SectionFade edge="bottom" to="footer" />
    </section>
  );
}

type PillProps = { href: string; label: string; value: string; icon: "phone" | "email" };

function ContactPill({ href, label, value, icon }: PillProps) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-3 rounded-2xl border border-ink/15 bg-ink/[0.05] px-5 py-3 transition-colors duration-300 hover:border-brand-amber/50 hover:bg-ink/[0.08] light:bg-white"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-amber/15 text-accent" aria-hidden="true">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          {icon === "phone" ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          )}
        </svg>
      </span>
      <span className="text-left">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-fg-muted">{label}</span>
        <span className="block text-sm font-bold text-fg">{value}</span>
      </span>
    </a>
  );
}
