import type { Field, GlobalConfig } from "payload";
import { isLoggedIn } from "../collections/access";
import { parseYouTubeId } from "../lib/youtube";
import { group, localizedText, localizedTextarea, mediaUpload } from "./fields";

const PARAGRAPHS_HINT = "Leave a blank line between paragraphs.";

const youtubeUrlField: Field = {
  name: "youtubeUrl",
  label: "YouTube link",
  type: "text",
  admin: {
    description: "Paste the video's YouTube link, e.g. https://www.youtube.com/watch?v=… Leave empty to hide the section.",
  },
  validate: (value: string | null | undefined) =>
    !value?.trim() || parseYouTubeId(value) !== null || "This isn't a YouTube video link.",
};

// Content of the Queens page, section by section. Layout, colours and the
// order of the sections stay in code. The queen type cards are the active
// "Queen bees" products (/admin → Products); this global holds the words around them.
export const QueensPage: GlobalConfig = {
  slug: "queens-page",
  label: "Queens page",
  access: {
    read: () => true,
    update: isLoggedIn,
  },
  fields: [
    group("hero", "Hero — full-width photo with the title and two buttons", [
      localizedText("title"),
      localizedTextarea("description"),
      mediaUpload("image", "Background photo", "Set the focal point to keep the subject in view."),
      localizedText("interestLabel", "Button 1 label (jumps to the interest form)"),
      localizedText("typesLabel", "Button 2 label (jumps to the queen types)"),
    ]),
    group("story", "Story — text beside a photo", [
      localizedText("eyebrow", "Section title (small capitals)"),
      localizedText("title"),
      localizedTextarea("description", "Description", PARAGRAPHS_HINT),
      mediaUpload("image", "Photo", "Leave empty to show an empty tinted frame."),
    ]),
    group("quote", "Quote — on the honeycomb background", [
      localizedTextarea("text", "Quote", "Without the quotation marks — the page adds them."),
      localizedText("author"),
      localizedText("role", "Author's role"),
    ]),
    group("video", "Video — YouTube video", [
      localizedText("title"),
      localizedTextarea("description", "Description", `Optional. ${PARAGRAPHS_HINT}`),
      youtubeUrlField,
    ]),
    group("types", "Queen types — the queen bee products as cards", [
      localizedText("eyebrow", "Section title (small capitals)"),
      localizedText("title"),
      localizedTextarea("description"),
      localizedText("note", "Note under the cards (optional)"),
    ]),
    group("interest", "Interest — call to action with the order form", [
      localizedText("eyebrow", "Small label above the title"),
      localizedText("title"),
      localizedTextarea("description"),
      localizedText("formTitle", "Form title"),
      localizedText("formDescription", "Form description"),
    ]),
  ],
};
