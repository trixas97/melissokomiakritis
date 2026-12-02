import type { Access, CollectionConfig } from "payload";
import { isLoggedIn } from "./access";

// Visitors only see active products; admins see everything.
const readActiveOrAll: Access = ({ req: { user } }) =>
  user ? true : { active: { equals: true } };

export const Products: CollectionConfig = {
  slug: "products",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "category", "price", "priceHidden", "active"],
  },
  access: {
    read: readActiveOrAll,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: "name", type: "text", localized: true, required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { position: "sidebar" },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Queen bees", value: "queen-bees" },
        { label: "Queen cells", value: "queen-cells" },
        { label: "Bee nucs", value: "bee-nucs" },
      ],
    },
    {
      name: "scientificName",
      label: "Latin name",
      type: "text",
      admin: { description: "Small capitals above the name on the card, e.g. “Apis mellifera cecropia”." },
    },
    { name: "description", type: "textarea", localized: true },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "availabilityLabel",
      label: "Availability chip",
      type: "text",
      localized: true,
      admin: { description: "Optional chip on the photo, e.g. “Available — 2027 season”. Leave empty to hide it." },
    },
    {
      name: "features",
      label: "Key features",
      type: "array",
      admin: { description: "Bullet list on the product card. The bold part comes first, then the rest of the sentence." },
      fields: [
        { name: "title", label: "Bold part", type: "text", localized: true, required: true },
        { name: "text", label: "Rest of the sentence", type: "text", localized: true },
      ],
    },
    { name: "price", type: "number", min: 0, admin: { description: "Price in euros" } },
    {
      name: "priceHidden",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Show “price on request” instead of the price" },
    },
    {
      name: "active",
      type: "checkbox",
      defaultValue: true,
      admin: { position: "sidebar", description: "Inactive products are hidden from the shop" },
    },
  ],
};
