import { VenueDto } from "@/app/api/venues/route";

export default async function Home() {
    const res = await fetch(`${process.env.API_URL}/api/venues`, { cache: "no-store" });
    const venues = (await res.json()) as VenueDto[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-2 text-2xl font-bold">Događaji</h1>
            <p className="mb-3 text-gray-600">Mesta održavanja:</p>
            <ul className="flex flex-col gap-1">
                {venues.map((v) => (
                    <li key={v.id}>{v.name} – {v.city}</li>
                ))}
            </ul>
        </main>
    );
}
