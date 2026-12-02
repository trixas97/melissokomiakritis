import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "products_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_features_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "queens_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"story_image_id" integer,
  	"video_youtube_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "queens_page_locales" (
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"hero_interest_label" varchar,
  	"hero_types_label" varchar,
  	"story_eyebrow" varchar,
  	"story_title" varchar,
  	"story_description" varchar,
  	"quote_text" varchar,
  	"quote_author" varchar,
  	"quote_role" varchar,
  	"video_title" varchar,
  	"video_description" varchar,
  	"types_eyebrow" varchar,
  	"types_title" varchar,
  	"types_description" varchar,
  	"types_note" varchar,
  	"interest_eyebrow" varchar,
  	"interest_title" varchar,
  	"interest_description" varchar,
  	"interest_form_title" varchar,
  	"interest_form_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "products" ADD COLUMN "scientific_name" varchar;
  ALTER TABLE "products_locales" ADD COLUMN "availability_label" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "shop_features_heading" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "shop_price_label" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "shop_reserve_button" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "shop_price_from" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "order_form_product" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "order_form_invalid" varchar;
  ALTER TABLE "labels_locales" ADD COLUMN "order_form_field_invalid" varchar;
  ALTER TABLE "products_features" ADD CONSTRAINT "products_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_features_locales" ADD CONSTRAINT "products_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "queens_page" ADD CONSTRAINT "queens_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "queens_page" ADD CONSTRAINT "queens_page_story_image_id_media_id_fk" FOREIGN KEY ("story_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "queens_page_locales" ADD CONSTRAINT "queens_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."queens_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_features_order_idx" ON "products_features" USING btree ("_order");
  CREATE INDEX "products_features_parent_id_idx" ON "products_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_features_locales_locale_parent_id_unique" ON "products_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "queens_page_hero_hero_image_idx" ON "queens_page" USING btree ("hero_image_id");
  CREATE INDEX "queens_page_story_story_image_idx" ON "queens_page" USING btree ("story_image_id");
  CREATE UNIQUE INDEX "queens_page_locales_locale_parent_id_unique" ON "queens_page_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "products_features" CASCADE;
  DROP TABLE "products_features_locales" CASCADE;
  DROP TABLE "queens_page" CASCADE;
  DROP TABLE "queens_page_locales" CASCADE;
  ALTER TABLE "products" DROP COLUMN "scientific_name";
  ALTER TABLE "products_locales" DROP COLUMN "availability_label";
  ALTER TABLE "labels_locales" DROP COLUMN "shop_features_heading";
  ALTER TABLE "labels_locales" DROP COLUMN "shop_price_label";
  ALTER TABLE "labels_locales" DROP COLUMN "shop_reserve_button";
  ALTER TABLE "labels_locales" DROP COLUMN "shop_price_from";
  ALTER TABLE "labels_locales" DROP COLUMN "order_form_product";
  ALTER TABLE "labels_locales" DROP COLUMN "order_form_invalid";
  ALTER TABLE "labels_locales" DROP COLUMN "order_form_field_invalid";`)
}
