type Props = {
    // ZAHTEV 5: props title, startsAt, venue, city i capacity
    title: string;
    startsAt: string;
    venue: string;
    city: string;
    capacity: number;
};

export default function EventCard(props: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            {/* ZAHTEV 5: naslov, mesto i grad, datum i broj mesta */}
            <h1 className="text-2xl font-bold">{props.title}</h1>
            <p>{props.venue}, {props.city}</p>
            <p>Datum: {new Date(props.startsAt).toLocaleDateString("sr-RS")}</p>
            <p>Mesta: {props.capacity}</p>
        </div>
    );
}
