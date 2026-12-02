import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE IF EXISTS "categories_breadcrumbs" CASCADE;
  ALTER TABLE "categories" DROP CONSTRAINT IF EXISTS "categories_parent_id_categories_id_fk";
  
  DROP INDEX IF EXISTS "categories_parent_idx";
  ALTER TABLE "categories" DROP COLUMN IF EXISTS "parent_id";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_background";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_dark";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_dark_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_card";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_card_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_popover";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_popover_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_primary";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_primary_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_primary_deep";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_secondary";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_secondary_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_muted";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_muted_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_accent";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_accent_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_destructive";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_destructive_foreground";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_border";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_input";
  ALTER TABLE "site_settings" DROP COLUMN IF EXISTS "theme_colors_ring";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "categories_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  ALTER TABLE "categories" ADD COLUMN IF NOT EXISTS "parent_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_background" varchar DEFAULT 'oklch(100% 0 0deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_dark" varchar DEFAULT 'oklch(100% 0 0deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_dark_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_card" varchar DEFAULT 'oklch(97% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_card_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_popover" varchar DEFAULT 'oklch(100% 0 0deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_popover_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_primary" varchar DEFAULT 'oklch(82% 0.17 85deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_primary_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_primary_deep" varchar DEFAULT 'oklch(58% 0.15 78deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_secondary" varchar DEFAULT 'oklch(96.5% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_secondary_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_muted" varchar DEFAULT 'oklch(96.5% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_muted_foreground" varchar DEFAULT 'oklch(55% 0.01 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_accent" varchar DEFAULT 'oklch(96.5% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_accent_foreground" varchar DEFAULT 'oklch(16.5% 0.02 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_destructive" varchar DEFAULT 'oklch(57.7% 0.245 27.325deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_destructive_foreground" varchar DEFAULT 'oklch(100% 0 0deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_border" varchar DEFAULT 'oklch(92% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_input" varchar DEFAULT 'oklch(92% 0.005 260deg)';
  ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "theme_colors_ring" varchar DEFAULT 'oklch(82% 0.17 85deg)';
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_breadcrumbs_doc_id_categories_id_fk') THEN ALTER TABLE "categories_breadcrumbs" ADD CONSTRAINT "categories_breadcrumbs_doc_id_categories_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_breadcrumbs_parent_id_fk') THEN ALTER TABLE "categories_breadcrumbs" ADD CONSTRAINT "categories_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action; END IF; END $$;
  CREATE INDEX IF NOT EXISTS "categories_breadcrumbs_order_idx" ON "categories_breadcrumbs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "categories_breadcrumbs_parent_id_idx" ON "categories_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "categories_breadcrumbs_doc_idx" ON "categories_breadcrumbs" USING btree ("doc_id");
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'categories_parent_id_categories_id_fk') THEN ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  CREATE INDEX IF NOT EXISTS "categories_parent_idx" ON "categories" USING btree ("parent_id");`)
}
