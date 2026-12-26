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

}
