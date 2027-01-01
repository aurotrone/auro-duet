ALTER TABLE "auroduet_pages" ADD COLUMN "thumbnail" text;
--> statement-breakpoint
ALTER TABLE "auroduet_pages" ADD COLUMN "theme" text DEFAULT 'classic' NOT NULL;
--> statement-breakpoint
ALTER TABLE "auroduet_tasks" ADD COLUMN "thumbnail" text;
--> statement-breakpoint
ALTER TABLE "auroduet_pages" DROP CONSTRAINT "auroduet_pages_kind_check";
--> statement-breakpoint
ALTER TABLE "auroduet_pages" ADD CONSTRAINT "auroduet_pages_kind_check" CHECK ("auroduet_pages"."kind" IN ('page', 'slides', 'dashboard', 'doc', 'design', 'design-system'));
--> statement-breakpoint
ALTER TABLE "auroduet_pages" ADD CONSTRAINT "auroduet_pages_theme_check" CHECK ("auroduet_pages"."theme" IN ('classic', 'studio', 'earth', 'ocean', 'editorial'));
