import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_main_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_top_right_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_bottom_right_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_main_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_top_right_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_bottom_right_id_media_id_fk";
  
  ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_main__64c2186c_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_main__64c2186c_fk" FOREIGN KEY ("collage_images_main_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_top_r_3fcf1705_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_top_r_3fcf1705_fk" FOREIGN KEY ("collage_images_top_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_botto_43aaf541_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_botto_43aaf541_fk" FOREIGN KEY ("collage_images_bottom_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_ma_9b254788_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_ma_9b254788_fk" FOREIGN KEY ("collage_images_main_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_to_b37c67a1_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_to_b37c67a1_fk" FOREIGN KEY ("collage_images_top_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_bo_f701b15d_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_bo_f701b15d_fk" FOREIGN KEY ("collage_images_bottom_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_main__64c2186c_fk";
  
  ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_top_r_3fcf1705_fk";
  
  ALTER TABLE "pages_blocks_statement_section" DROP CONSTRAINT IF EXISTS "pages_blocks_statement_section_collage_images_botto_43aaf541_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_ma_9b254788_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_to_b37c67a1_fk";
  
  ALTER TABLE "_pages_v_blocks_statement_section" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_statement_section_collage_images_bo_f701b15d_fk";
  
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_main_id_media_id_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_main_id_media_id_fk" FOREIGN KEY ("collage_images_main_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_top_right_id_media_id_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_top_right_id_media_id_fk" FOREIGN KEY ("collage_images_top_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_statement_section_collage_images_bottom_right_id_media_id_fk') THEN ALTER TABLE "pages_blocks_statement_section" ADD CONSTRAINT "pages_blocks_statement_section_collage_images_bottom_right_id_media_id_fk" FOREIGN KEY ("collage_images_bottom_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_main_id_media_id_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_main_id_media_id_fk" FOREIGN KEY ("collage_images_main_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_top_right_id_media_id_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_top_right_id_media_id_fk" FOREIGN KEY ("collage_images_top_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_statement_section_collage_images_bottom_right_id_media_id_fk') THEN ALTER TABLE "_pages_v_blocks_statement_section" ADD CONSTRAINT "_pages_v_blocks_statement_section_collage_images_bottom_right_id_media_id_fk" FOREIGN KEY ("collage_images_bottom_right_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_requested_at";`)
}
