export default async function DogadjajPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    // ZAHTEV 4: učitati događaj sa /api/events/{id} (preko API_URL); ako ne postoji – „Događaj nije pronađen.”
    // ZAHTEV 5: prikazati ga komponentom EventCard

    return (
        <main className="mx-auto max-w-xl p-6">
            <p>Događaj {id}</p>
        </main>
    );
}
