# Prodavnica patika – Full-stack e-commerce

Aplikacija za prodaju patika (sneakers) sa prijavom, korpom i simulacijom checkout-a.

## Struktura projekta

- **Backend (Python):** `backend/` – Flask, PostgreSQL (SQLAlchemy), JWT, seed podaci
- **Frontend (React):** `frontend/moj-projekat/` – Vite + React, Redux, React Router

## Preduslovi

- **Python 3.10+**
- **PostgreSQL** – lokalno instaliran i pokrenut (npr. baza `patike_shop`)

## Pokretanje

### 1. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
# Uredi .env: DATABASE_URL (npr. postgresql://postgres:postgres@localhost:5432/patike_shop), JWT_SECRET
python run.py
```

Server: **http://localhost:5000**. Pri prvom startu kreiraju se tabele i ubacuje seed (primeri patika).

### 2. Frontend

```bash
cd frontend/moj-projekat
npm install
npm run dev
```

Frontend: **http://localhost:5173**.

## Funkcionalnosti

- **Registracija / Prijava** – JWT, token u localStorage
- **Lista proizvoda** – patike sa slikama i cenama (seed podaci)
- **Korpa** – dodavanje/uklanjanje, sinhronizacija sa backendom (za prijavljene)
- **Checkout** – kreiranje porudžbine, pražnjenje korpe, poruka o uspehu
- **Zaštićene rute** – /checkout zahteva prijavu (preusmeravanje na /login)
- **UI na srpskom** – „Dodaj u korpu“, „Završi kupovinu“, „Patike na prodaju“ itd.

## API (kratko)

| Metoda | Putanja | Opis |
|--------|---------|------|
| POST | /api/auth/register | Registracija |
| POST | /api/auth/login | Prijava (vraća JWT) |
| GET | /api/products | Lista proizvoda (javno) |
| GET | /api/cart | Korpa (Bearer token) |
| POST | /api/cart/add | Dodaj u korpu |
| DELETE | /api/cart/remove/:productId | Ukloni iz korpe |
| POST | /api/checkout | Završi kupovinu (zaštićeno) |

Detaljnije u `backend/README.md`.
