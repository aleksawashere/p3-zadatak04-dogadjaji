import { EventDto } from "@/app/api/events/[id]/route";
import EventCard from "@/components/EventCard";

export default async function DogadjajPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // ZAHTEV 4: učitati događaj sa /api/events/[id] (preko API_URL); ako ne postoji, vratiti tekst „Događaj nije pronađen.”
    const res = await fetch(`${process.env.API_URL}/api/events/${id}`, { cache: "no-store" });
    if (!res.ok) {
        return <p>Događaj nije pronađen.</p>;
    }
    const event = (await res.json()) as EventDto;

    return (
        <main className="mx-auto max-w-xl p-6">
            {/* ZAHTEV 5: prikazati događaj komponentom EventCard */}
            <EventCard title={event.title} startsAt={event.startsAt} venue={event.venue} city={event.city} capacity={event.capacity} />
        </main>
    );
}
