CREATE TABLE "contributions" (
	"id" uuid PRIMARY KEY,
	"owner" text NOT NULL,
	"author" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"fixed_place" text,
	"custom_place" uuid,
	"content" jsonb NOT NULL,
	CONSTRAINT "contributions_place_reference" CHECK (
    ("content"->>'type' = 'plek' AND num_nonnulls("fixed_place", "custom_place") = 0)
    OR ("content"->>'type' IN ('tip', 'foto') AND num_nonnulls("fixed_place", "custom_place") = 1)
  )
);
--> statement-breakpoint
CREATE INDEX "contributions_custom_place_idx" ON "contributions" ("custom_place");--> statement-breakpoint
ALTER TABLE "contributions" ADD CONSTRAINT "contributions_custom_place_contributions_id_fkey" FOREIGN KEY ("custom_place") REFERENCES "contributions"("id") ON DELETE RESTRICT;