# Pokretanje aplikacije preko Dockera

Sve što ti treba: **Docker** i **Docker Compose** (na Windowsu obično dolaze zajedno sa [Docker Desktop](https://www.docker.com/products/docker-desktop/)).

## Jedna komanda

U root folderu projekta (gde je `docker-compose.yml`) u terminalu ukucaj:

```bash
docker compose up --build
```

Prvi put će izgraditi slike (može trajati par minuta). Kad sve podigne, vidiš nešto kao:

- `patike-postgres` – baza
- `patike-backend` – API na portu 5000
- `patike-frontend` – aplikacija na portu 3000

## Kako otvoriti aplikaciju

U browseru otvori: **http://localhost:3000**

API backend je na **http://localhost:5000** (frontend ga koristi automatski).

## Zaustavljanje

- **Ctrl+C** u terminalu gde radi `docker compose up`
- Ili u drugom terminalu: `docker compose down`

## Korisne komande

| Komanda | Šta radi |
|--------|----------|
| `docker compose up -d` | Pokreće u pozadini (bez logova u terminalu) |
| `docker compose down` | Zaustavlja i uklanja kontejnere |
| `docker compose down -v` | Isto + briše volume (baza se briše) |
| `docker compose up --build` | Ponovo gradi slike i pokreće (posle izmene koda) |

## Šta je uključeno

- **postgres** – PostgreSQL 16, baza `patike_shop`, podaci u volumeu `patike_pgdata`
- **backend** – Python API (Flask, SQLAlchemy), seed ubacuje patike
- **frontend** – React (Vite) build, serviran preko nginx na portu 3000
