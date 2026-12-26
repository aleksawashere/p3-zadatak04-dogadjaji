import { EventDto } from "@/app/api/events/[id]/route";
import EventCard from "@/components/EventCard";

export default async function DogadjajPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // ZAHTEV 4: učitati događaj sa /api/events/[id] (preko API_URL); ako ne postoji, vratiti tekst „Događaj nije pronađen.”


    return (
        <main className="mx-auto max-w-xl p-6">
            {/* ZAHTEV 5: prikazati događaj komponentom EventCard */}
        </main>
    );
}
