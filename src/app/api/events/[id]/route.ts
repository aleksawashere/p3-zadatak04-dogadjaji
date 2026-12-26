import { db } from "@/db";
import { events, venues } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export interface EventDto {
    id: string;
    title: string;
    startsAt: string;
    capacity: number;
    venue: string;
    city: string;
}

type Params = { params: Promise<{ id: string }> };

// GET /api/events/[id]
export async function GET(_req: Request, { params }: Params) {
    const { id } = await params;

    // ZAHTEV 4: vratiti događaj sa imenom i gradom mesta (200), događaj ne postoji (404)
    const [event] = await db
        .select({ id: events.id, title: events.title, startsAt: events.startsAt, capacity: events.capacity, venue: venues.name, city: venues.city })
        .from(events)
        .innerJoin(venues, eq(events.venueId, venues.id))
        .where(eq(events.id, id));

    if (!event) {
        return NextResponse.json({ error: "Događaj ne postoji" }, { status: 404 });
    }
    return NextResponse.json(event);
}
