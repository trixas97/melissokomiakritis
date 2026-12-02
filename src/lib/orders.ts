"use server";

import "server-only";
import { z } from "zod";
import { getPayloadClient } from "@/lib/payload";
import { routing } from "@/i18n/routing";

// The order form on the product pages. Validated here first; the Orders
// collection's own field validation is the second line of defence.
const orderSchema = z.object({
  product: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().min(1).max(999),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(200).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{6,20}$/),
  notes: z.string().trim().max(2000).optional(),
  locale: z.enum(routing.locales),
  // Honeypot — hidden from people, so only bots fill it in
  website: z.string().max(0).optional(),
});

export type OrderField = Exclude<keyof z.infer<typeof orderSchema>, "locale" | "website">;

export type OrderResult =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fields: OrderField[] }
  | { status: "error" };

const textOf = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
};

export async function createOrder(_previous: OrderResult, formData: FormData): Promise<OrderResult> {
  const parsed = orderSchema.safeParse({
    product: textOf(formData, "product"),
    quantity: textOf(formData, "quantity"),
    name: textOf(formData, "name"),
    email: textOf(formData, "email"),
    phone: textOf(formData, "phone"),
    notes: textOf(formData, "notes") || undefined,
    locale: textOf(formData, "locale"),
    website: textOf(formData, "website") ?? "",
  });

  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((issue) => String(issue.path[0])))];
    // A filled honeypot or a tampered locale isn't something a person can fix
    if (fields.includes("website") || fields.includes("locale")) return { status: "error" };
    return { status: "invalid", fields: fields as OrderField[] };
  }

  const { product, quantity, name, email, phone, notes, locale } = parsed.data;
  const order = { product, quantity, name, email, phone, notes, locale };

  try {
    const payload = await getPayloadClient();
    // Only active products can be ordered — the id comes from the browser
    const { totalDocs } = await payload.count({
      collection: "products",
      where: { and: [{ id: { equals: order.product } }, { active: { equals: true } }] },
    });
    if (totalDocs === 0) return { status: "invalid", fields: ["product"] };

    await payload.create({ collection: "orders", data: { ...order, status: "pending" } });
    return { status: "success" };
  } catch (error) {
    console.error("[createOrder] Failed to save the order", error);
    return { status: "error" };
  }
}
