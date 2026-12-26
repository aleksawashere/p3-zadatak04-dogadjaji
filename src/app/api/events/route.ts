import { db } from "@/db";
import { events, venues } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// POST /api/events
export async function POST(req: Request) {
    const { title, startsAt, capacity, venueId } = (await req.json()) as { title: string; startsAt: string; capacity: number; venueId: string };
    const date = new Date(startsAt);
    const dateOk = !isNaN(date.getTime()); // false ako datum nije ispravan

    // ZAHTEV 4: neispravni podaci (400)
    if (!title?.trim() || !dateOk || !Number.isInteger(capacity) || capacity <= 0 || !venueId) {
        return NextResponse.json({ error: "Naziv, datum, kapacitet (pozitivan ceo broj) i mesto su obavezni" }, { status: 400 });
    }

    const [venue] = await db.select().from(venues).where(eq(venues.id, venueId));
    // ZAHTEV 4: mesto ne postoji (404)
    if (!venue) {
        return NextResponse.json({ error: "Mesto ne postoji" }, { status: 404 });
    }

    // ZAHTEV 4: upisati događaj (datum je u promenljivoj date) i vratiti ga (201)
    const [event] = await db
        .insert(events)
        .values({ title, startsAt: date, capacity, venueId })
        .returning();

    return NextResponse.json(event, { status: 201 });
}
