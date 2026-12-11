CREATE TABLE `fault_reports` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`asset_id` text NOT NULL,
	`reporter_name` text NOT NULL,
	`reporter_email` text NOT NULL,
	`category` text NOT NULL,
	`description` text NOT NULL,
	`reference` text,
	`reported_at` text NOT NULL
);
