type Props = {
  children: string;
  centered?: boolean; // a short amber rule on both sides instead of only before
};

// Small amber capitals above a section title, led by a short amber rule.
export default function Eyebrow({ children, centered = false }: Props) {
  const rule = <span className="inline-block h-[2px] w-7 bg-brand-amber" aria-hidden="true" />;
  return (
    <p
      className={`inline-flex items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent ${
        centered ? "justify-center" : ""
      }`}
    >
      {rule}
      {children}
      {centered && rule}
    </p>
  );
}
