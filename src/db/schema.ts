import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// mesta održavanja – postoje u pripremi
export const venues = pgTable("venues", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 150 }).notNull(),
    city: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// ZAHTEV 3: tabela events
