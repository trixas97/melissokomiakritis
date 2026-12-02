"use client";

import { useActionState, useEffect, useRef, useState, startTransition, type FormEvent, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { createOrder, type OrderField, type OrderResult } from "@/lib/orders";
import { SELECT_PRODUCT_EVENT } from "@/components/shop/selectProduct";

type Props = {
  products: { id: number; name: string }[];
};

const INITIAL: OrderResult = { status: "idle" };

const inputClass =
  "w-full rounded-xl border bg-ink/[0.04] px-4 py-2.5 text-sm text-fg placeholder:text-fg-faint transition-colors focus:outline-none focus:ring-2 focus:ring-brand-amber/60 light:bg-white";

// The order form: saves an order for the owner to confirm by phone or email.
// A product card's Reserve button preselects its product here.
export default function OrderForm({ products }: Props) {
  const t = useTranslations("order_form");
  const locale = useLocale();
  const formRef = useRef<HTMLFormElement>(null);
  const [productId, setProductId] = useState(String(products[0]?.id ?? ""));
  const [result, formAction, isPending] = useActionState(createOrder, INITIAL);

  useEffect(() => {
    const onSelect = (event: Event) => setProductId(String((event as CustomEvent<number>).detail));
    window.addEventListener(SELECT_PRODUCT_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PRODUCT_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (result.status === "success") formRef.current?.reset();
  }, [result]);

  // Submitted by hand rather than through `action`, so React doesn't clear
  // what the visitor typed when the server sends back a validation error
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  const invalidFields = result.status === "invalid" ? result.fields : [];
  const fieldProps = (name: OrderField) => {
    const isInvalid = invalidFields.includes(name);
    return {
      id: `order-${name}`,
      name,
      "aria-invalid": isInvalid || undefined,
      "aria-describedby": isInvalid ? `order-${name}-error` : undefined,
      className: `${inputClass} ${isInvalid ? "border-red-500/70" : "border-ink/15"}`,
    };
  };
  const fieldError = (name: OrderField) =>
    invalidFields.includes(name) && (
      <p id={`order-${name}-error`} className="mt-1 text-xs text-red-500">
        {t("field_invalid")}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: hidden from people and screen readers, so only bots fill it in */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Field label={t("name")} htmlFor="order-name">
        <input type="text" required autoComplete="name" maxLength={120} {...fieldProps("name")} />
        {fieldError("name")}
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label={t("phone")} htmlFor="order-phone">
          <input type="tel" required autoComplete="tel" maxLength={20} {...fieldProps("phone")} />
          {fieldError("phone")}
        </Field>
        <Field label={t("quantity")} htmlFor="order-quantity">
          <input type="number" required min={1} max={999} defaultValue={1} {...fieldProps("quantity")} />
          {fieldError("quantity")}
        </Field>
      </div>

      <Field label={t("email")} htmlFor="order-email">
        <input type="email" required autoComplete="email" maxLength={200} {...fieldProps("email")} />
        {fieldError("email")}
      </Field>

      <Field label={t("product")} htmlFor="order-product">
        <select
          required
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
          {...fieldProps("product")}
        >
          {products.map((product) => (
            <option key={product.id} value={product.id} className="bg-canvas text-fg">
              {product.name}
            </option>
          ))}
        </select>
        {fieldError("product")}
      </Field>

      <Field label={t("notes")} htmlFor="order-notes">
        <textarea rows={2} maxLength={2000} {...fieldProps("notes")} />
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm font-semibold text-[#0c1500] shadow-lg shadow-brand-amber/20 transition-colors duration-300 hover:bg-brand-amber-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber/60 disabled:cursor-wait disabled:opacity-60"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        {t("submit")}
      </button>

      <div aria-live="polite">
        {result.status !== "idle" && (
          <p
            className={`rounded-xl border p-3 text-center text-sm font-semibold ${
              result.status === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 light:text-emerald-700"
                : "border-red-500/40 bg-red-500/10 text-red-500"
            }`}
          >
            {result.status === "success" ? t("success") : result.status === "invalid" ? t("invalid") : t("error")}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fg-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
