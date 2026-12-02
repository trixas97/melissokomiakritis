import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getProducts, getQueensPage, getSiteSettings } from "@/lib/content";
import { resolveImage } from "@/lib/media";
import { pick } from "@/lib/text";
import { parseYouTubeId } from "@/lib/youtube";
import QueensHero from "@/components/queens/QueensHero";
import QueensStory from "@/components/queens/QueensStory";
import QueensQuote from "@/components/queens/QueensQuote";
import QueenTypes from "@/components/queens/QueenTypes";
import QueensInterest from "@/components/queens/QueensInterest";
import VideoSection from "@/components/shared/VideoSection";

type Props = {
  params: Promise<{ locale: string }>;
};

// The Queens page. The section order is fixed here; the words and photos come
// from /admin → Queens page, and the breed cards from the active "Queen bees"
// products in /admin → Products.
export default async function QueensPage({ params }: Props) {
  const { locale: localeParam } = await params;
  const locale = localeParam as (typeof routing.locales)[number];
  const t = await getTranslations("queens");
  const [content, products, settings] = await Promise.all([
    getQueensPage(locale),
    getProducts("queen-bees", locale),
    getSiteSettings(locale),
  ]);
  const { hero, story, quote, video, types, interest } = content;
  const videoId = parseYouTubeId(video?.youtubeUrl);

  return (
    <>
      <QueensHero
        title={pick(hero?.title, t("hero_title"))}
        description={hero?.description}
        image={resolveImage(hero?.image)}
        interestLabel={pick(hero?.interestLabel, t("interest_cta"))}
        typesLabel={pick(hero?.typesLabel, t("types_cta"))}
      />

      <QueensStory
        eyebrow={story?.eyebrow}
        title={story?.title}
        description={story?.description}
        image={resolveImage(story?.image)}
      />

      {quote?.text?.trim() && <QueensQuote text={quote.text} author={quote.author} role={quote.role} />}

      <div className="flex flex-col gap-20 py-20 sm:gap-28 sm:py-28">
        {videoId && (
          <VideoSection videoId={videoId} title={pick(video?.title, t("video_title"))} description={video?.description} />
        )}

        <QueenTypes
          eyebrow={types?.eyebrow}
          title={pick(types?.title, t("types_title"))}
          description={types?.description}
          note={types?.note}
          products={products}
        />
      </div>

      <QueensInterest
        eyebrow={interest?.eyebrow}
        title={pick(interest?.title, t("interest_title"))}
        description={interest?.description}
        formTitle={pick(interest?.formTitle, t("form_title"))}
        formDescription={interest?.formDescription}
        phone={settings.footer?.phone}
        email={settings.footer?.email}
        products={products.map(({ id, name }) => ({ id, name }))}
      />
    </>
  );
}
