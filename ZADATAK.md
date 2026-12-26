# Primer testa 3 – Događaji

**Ukupno:** 25 poena (5 zahteva × 5 poena) · **Vreme za rad (naša procena):** 75 minuta

## Opis aplikacije

Događaji su delimično gotova Next.js aplikacija sa PostgreSQL bazom. Trenutno radi deo sa **mestima održavanja**: postoji tabela `venues` (sa migracijom i početnim podacima – Sava Centar, Dom omladine, Spens), ruta `GET /api/venues` i početna stranica, koja prikazuje mesta. Stranica jednog događaja, `/dogadjaji/[id]`, postoji, ali za sada prikazuje samo id iz adrese.

Vaš zadatak je da aplikaciju dokerizujete i dodate **događaje** – upis novog događaja i prikaz jednog događaja po id-ju.

## Projekat

- Sve komande se pokreću iz root direktorijuma projekta.
- Mesta za dopunu su u fajlovima označena komentarom `ZAHTEV n`. Novi fajlovi se prave na putanjama navedenim u zahtevima.
- U ovom primeru se neki delovi pišu ceo – zato su sva imena (image, kontejneri, mreža, volumen, baza) navedena u zahtevima i moraju se prepisati tačno.
- Korisnik, lozinka i ime baze su u `env/database.env`, a adresa baze i adresa servera (`API_URL`) u `env/web.env`.

## Zahtevi

### Zahtev 1 – Dockerfile (5 poena)

Napisati `Dockerfile` za pokretanje aplikacije u razvojnom režimu.

- Bazni image je `node:24-alpine`, a radni folder u image-u `/app`.
- Prvo se kopiraju samo `package.json` i `package-lock.json` i instaliraju paketi, a zatim ostatak projekta.
- Dokumentovati da aplikacija radi na portu **3000**.
- Kontejner pokreće npm skriptu `dev`. Komandu napisati u obliku niza.

Image se pravi pod imenom `dogadjaji-web`.

### Zahtev 2 – compose.yaml (5 poena)

Servis `web` je već opisan u `compose.yaml` i čeka da baza bude zdrava. Dopisati servis `database`:

- koristi image `postgres:17`, a kontejner se zove `dogadjaji-baza`;
- koristi promenljive iz `./env/database.env` i povezan je na mrežu `dogadjaji-mreza`;
- podaci se čuvaju u imenovanom volumenu `dogadjaji-pgdata` (folder sa podacima Postgres-a je `/var/lib/postgresql/data`);
- zdravlje baze se proverava alatom `pg_isready` za korisnika `student` i bazu `dogadjaji` – na svakih 10 sekundi, sa vremenskim ograničenjem od 5 sekundi i najviše 5 pokušaja;
- bazi se port ne otvara.

Na dnu fajla deklarisati volumen `dogadjaji-pgdata`.

### Zahtev 3 – Šema i migracija (5 poena)

U `src/db/schema.ts` dodati tabelu `events`. Svaki događaj se održava na jednom mestu.

| Polje u kodu | Kolona u bazi | Tip i pravila |
|---|---|---|
| `id` | `id` | uuid, primarni ključ, generiše se automatski |
| `title` | `title` | tekst do 200 znakova, obavezan |
| `startsAt` | `starts_at` | datum i vreme, obavezan |
| `capacity` | `capacity` | ceo broj, obavezan |
| `venueId` | `venue_id` | uuid, spoljni ključ ka `venues.id`, obavezan |
| `createdAt` | `created_at` | datum i vreme, podrazumevano trenutno vreme |

Za novu tabelu generisati i primeniti migraciju. Migracija se pokreće **u kontejneru aplikacije**.

### Zahtev 4 – Rute na backend-u i frontend-u (5 poena)

**Backend:**

- `POST /api/events` (`src/app/api/events/route.ts`) prima `{ title, startsAt, capacity, venueId }` i upisuje nov događaj. Ako je naslov prazan, datum nije ispravan, kapacitet nije pozitivan ceo broj ili mesto nije zadato, odgovor je **400**. Ako zadato mesto ne postoji u bazi, odgovor je **404**. Uspešan upis vraća **201** sa novim događajem.
- `GET /api/events/[id]` (`src/app/api/events/[id]/route.ts`) vraća jedan događaj kao JSON objekat sa poljima `id`, `title`, `startsAt`, `capacity`, `venue` i `city`, gde su `venue` i `city` ime i grad mesta održavanja. Ako događaj ne postoji, odgovor je **404**.

**Frontend** – stranica `/dogadjaji/[id]` (`src/app/dogadjaji/[id]/page.tsx`) učitava događaj sa rute `GET /api/events/[id]`. Adresa servera se uzima iz promenljive `API_URL`, a podaci se ne keširaju. Ako odgovor nije uspešan, stranica prikazuje tekst **Događaj nije pronađen.**

### Zahtev 5 – Komponenta i props (5 poena)

Napraviti komponentu `EventCard` (`src/components/EventCard.tsx`) koja prima props `title`, `startsAt`, `venue`, `city` i `capacity`. Komponenta prikazuje:

- naslov događaja,
- red `<mesto>, <grad>` (npr. `Sava Centar, Beograd`),
- datum održavanja,
- red `Mesta: <kapacitet>` (npr. `Mesta: 4000`).

Stranica `/dogadjaji/[id]` prikazuje događaj ovom komponentom.

## Pokretanje i podaci za proveru

- Aplikacija se pokreće Docker Compose-om iz root-a aplikacije (posle zahteva 1 i 2). Posle prvog pokretanja u kontejneru aplikacije izvršiti npm skripte `db:migrate` i `db:seed` – one pripremaju postojeći deo (mesta). Posle zahteva 3 skripta `db:migrate` se pokreće ponovo.
- Posle zahteva 4 dodati događaj i otvoriti njegovu stranicu (id je u odgovoru):

```bash
curl -X POST localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"Koncert","startsAt":"2027-03-15T20:00:00","capacity":4000,"venueId":"00000000-0000-0000-0000-000000000c01"}'
```

Id-jevi mesta: Sava Centar `…0c01`, Dom omladine `…0c02`, Spens `…0c03`.

## Ocenjivanje

U trenutku provere aplikacija mora da radi u Docker-u: oba kontejnera pokrenuta, baza zdrava. Provera se pokreće iz root-a aplikacije:

```bash
chmod +x provera.sh
sudo ./provera.sh <username>
```

Skripta za svaki zahtev ispisuje ostvareni deo (`1.00 / 1.00` = svih 5 poena).
