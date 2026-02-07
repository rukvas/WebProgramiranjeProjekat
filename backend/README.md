# Backend – Patike Shop (Flask)

Backend je napisan u **Pythonu** sa **Flask** frameworkom. Baza: **PostgreSQL** (SQLAlchemy).

Tabele koriste standardne nazive (snake_case: `users`, `products`, `cart_items`, itd.). Ako nema proizvoda u prodavnici, u Dockeru jednom pokreni: `docker compose down -v` (obriše volume baze), pa zatim `docker compose up --build` da se kreira nova baza i ubaci seed.

## Preduslov

- Python 3.10+
- PostgreSQL (npr. baza `patike_shop`)

## Podešavanje

1. Kreiraj virtualno okruženje i aktiviraj ga:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
2. Instaliraj zavisnosti:
   ```bash
   pip install -r requirements.txt
   ```
3. Kopiraj `.env.example` u `.env` i popuni `DATABASE_URL`, `JWT_SECRET`, po želji `CORS_ORIGIN` i `PORT`.

## Pokretanje

```bash
python run.py
```

Server sluša na **http://localhost:5000** (ili na PORT iz .env).

Pri startu se kreiraju tabele (ako ne postoje) i pokreće seed (primeri patika).

## API (isti kao ranije)

- POST /api/auth/register
- POST /api/auth/login
- GET /api/products
- GET /api/cart (Bearer token)
- POST /api/cart/add
- DELETE /api/cart/remove/<product_id>
- POST /api/checkout
