"use client";

import { selectProduct } from "@/components/shop/selectProduct";

type Props = {
  productId: number;
  label: string;
  accent?: boolean; // filled amber instead of outlined
};

// Jumps to the order form (#interest) with this product preselected. Without
// JavaScript it still jumps to the form.
export default function ReserveButton({ productId, label, accent = false }: Props) {
  return (
    <a
      href="#interest"
      onClick={() => selectProduct(productId)}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber/60 ${
        accent
          ? "bg-brand-amber text-[#0c1500] hover:bg-brand-amber-dark"
          : "border border-ink/20 text-fg hover:border-transparent hover:bg-brand-amber hover:text-[#0c1500]"
      }`}
    >
      {label}
      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
      </svg>
    </a>
  );
}
