import { integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// mesta održavanja – postoje u pripremi
export const venues = pgTable("venues", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 150 }).notNull(),
    city: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// events: tabela za zahtev 3
export const events = pgTable("events", {
    id: uuid().primaryKey().defaultRandom(),
    // ZAHTEV 3: kolone title, startsAt, capacity, venueId i createdAt
    title: varchar({ length: 200 }).notNull(),
    startsAt: timestamp("starts_at").notNull(),
    capacity: integer().notNull(),
    venueId: uuid("venue_id").references(() => venues.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
