import { db } from "./index";
import { venues } from "./schema";

const VENUE_IDS = {
    SAVA: "00000000-0000-0000-0000-000000000c01",
    DOM: "00000000-0000-0000-0000-000000000c02",
    ARENA: "00000000-0000-0000-0000-000000000c03",
} as const;

await db.insert(venues).values([
    { id: VENUE_IDS.SAVA, name: "Sava Centar", city: "Beograd" },
    { id: VENUE_IDS.DOM, name: "Dom omladine", city: "Beograd" },
    { id: VENUE_IDS.ARENA, name: "Spens", city: "Novi Sad" },
]).onConflictDoNothing();

process.exit(0);
