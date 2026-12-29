ALTER TABLE destinations ADD COLUMN recommended_hotel text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE packages ADD COLUMN recommended_hotel text NOT NULL DEFAULT '';
