# Dokumentacija projekta – Prodavnica patika (Patike Shop)

Dokument opisuje strukturu projekta, sve fajlove i njihovu namenu, kao i alate i tehnologije korišćene u razvoju.

---

## 1. Uvod

Projekat je **full-stack e-commerce aplikacija** za prodaju patika (sneakers). Sastoji se od:

- **Backend** (Python, Flask, PostgreSQL) – API, autentifikacija, baza
- **Frontend** (React, Vite) – korisnički interfejs
- **Docker** – opciono pokretanje cele aplikacije jednom komandom

U dokumentaciji se opisuje **backend** (Flask) i **frontend/moj-projekat**.

---

## 2. Korišćeni alati i tehnologije

### 2.1 Opšte

| Alat / tehnologija | Verzija / napomena | Namena |
|--------------------|--------------------|--------|
| **Python** | 3.10+ | Okruženje za backend (Flask) |
| **Node.js** | 20+ | Potreban za frontend (Vite, npm) |
| **npm** | uz Node.js | Menadžer paketa za frontend |
| **PostgreSQL** | 16 (preporučeno) | Relaciona baza podataka |
| **Docker** | Desktop ili Engine | Kontejnerizacija (baza, backend, frontend) |
| **Git** | opciono | Verzija koda |

### 2.2 Backend (backend – Flask)

| Paket | Namena |
|-------|--------|
| **Flask** | Web framework – rute, zahtevi, odgovori |
| **Flask-SQLAlchemy** | ORM za PostgreSQL (modeli, upiti) |
| **Flask-CORS** | Dozvola za zahteve sa drugog domena (frontend) |
| **PyJWT** | JWT za autentifikaciju (tokeni) |
| **bcrypt** | Hashovanje lozinki |
| **python-dotenv** | Učitavanje promenljivih iz .env fajla |
| **psycopg2-binary** | PostgreSQL drajver za Python |

### 2.3 Frontend (frontend/moj-projekat)

| Paket | Namena |
|-------|--------|
| **react** | Biblioteka za korisnički interfejs (komponente, stanje) |
| **react-dom** | Renderovanje Reacta u browser |
| **react-router-dom** | Rutiranje (početna, prodavnica, korpa, login, itd.) |
| **@reduxjs/toolkit** | Upravljanje globalnim stanjem (auth, korpa) |
| **react-redux** | Povezivanje React komponenti sa Redux store-om |
| **axios** | HTTP klijent za pozive ka backend API-ju |
| **react-toastify** | Toast obaveštenja (uspeh, greška) |
| **vite** | Build alat i dev server (brz HMR) |
| **@vitejs/plugin-react** | Vite plugin za React |
| **eslint** | Provera kvaliteta koda (lint) |

---

## 3. Struktura projekta (root – folder Goljo)

| Fajl / folder | Opis |
|----------------|------|
| **docker-compose.yml** | Definiše tri servisa: PostgreSQL, backend, frontend. Jedna komanda `docker compose up --build` pokreće sve. |
| **README-ECOMMERCE.md** | Kratko uputstvo za projekat (bez Dockera): kako pokrenuti backend i frontend. |
| **README-DOCKER.md** | Uputstvo za pokretanje preko Dockera. |
| **Dokumentacija-projekta.md** | Ovaj dokument – opis fajlova i alata. |
| **backend/** | Backend aplikacija (Python, Flask, PostgreSQL). |
| **frontend/** | Folder u kome se nalazi React projekat. |

---

## 4. Backend – backend (Flask)

### 4.1 Fajlovi u root-u backend

| Fajl | Namena |
|------|--------|
| **run.py** | Ulazna tačka: kreira Flask app, povezuje se na bazu (sa retry), kreira tabele, pokreće seed, pokreće server na portu 5000. |
| **config.py** | Konfiguracija iz .env: DATABASE_URL, JWT_SECRET, itd. |
| **models.py** | Svi modeli (User, Product, Cart, CartItem, Order, OrderItem), SQLAlchemy, plus token_required dekorator i create_token. |
| **seed.py** | Uklanja određene modele iz prodavnice (npr. Air Force 1, Dunk Low), dodaje primerke patika ako baza prazna ili nedostaju. |
| **requirements.txt** | Python zavisnosti: Flask, Flask-SQLAlchemy, Flask-CORS, PyJWT, bcrypt, python-dotenv, psycopg2-binary. |
| **.env.example** | Primer: DATABASE_URL, JWT_SECRET, CORS_ORIGIN, PORT. |
| **.dockerignore** | Isključuje __pycache__, .env, venv pri Docker build-u. |
| **Dockerfile** | Python 3.12-slim, instalacija libpq i requirements, CMD python run.py. |
| **README.md** | Uputstvo za backend (venv, pip, python run.py). |

### 4.2 routes/

Flask blueprinti – svaki definiše grupu API ruta.

| Fajl | Namena |
|------|--------|
| **__init__.py** | Registruje sve blueprint-e na /api/auth, /api/products, /api/cart, /api/checkout. |
| **auth.py** | POST /register, POST /login – registracija i prijava, vraćanje JWT i user. |
| **products.py** | GET / – lista svih proizvoda (javno). |
| **cart.py** | GET /, POST /add, DELETE /remove/<product_id> – korpa (zaštićeno sa @token_required). |
| **checkout.py** | POST / – završi kupovinu, kreira Order, prazni korpu (zaštićeno). |

### 4.3 Modeli (u models.py)

| Model | Tabela | Opis |
|-------|--------|------|
| **User** | Users | id, email, password (hash), role; set_password, check_password, to_dict. |
| **Product** | Products | id, name, price, description, image_url, stock. |
| **Cart** | Carts | id, user_id (jedna korpa po korisniku). |
| **CartItem** | CartItems | cart_id, product_id, quantity. |
| **Order** | Orders | user_id, total_price, address, phone, status. |
| **OrderItem** | OrderItems | order_id, product_id, quantity, price. |

Dekorator **token_required** proverava Bearer JWT i prosleđuje trenutnog korisnika u rutu.

---

## 5. Frontend – frontend/moj-projekat

### 5.1 Fajlovi u root-u frontend/moj-projekat

| Fajl | Namena |
|------|--------|
| **package.json** | Zavisnosti (react, react-router-dom, redux, axios, react-toastify) i skripte: dev, build, lint, preview. |
| **package-lock.json** | Zaključane verzije paketa. |
| **vite.config.js** | Konfiguracija Vite-a (npr. React plugin). |
| **index.html** | Jedina HTML stranica; u njoj se učitava /src/main.jsx. |
| **eslint.config.js** | Pravila ESLint-a za projekat. |
| **.gitignore** | Fajlovi koje Git ignoriše (node_modules, dist, itd.). |
| **.dockerignore** | Isključuje node_modules i dist pri Docker build-u. |
| **Dockerfile** | Dvofazni build: prva faza – npm ci i npm run build (React); druga faza – nginx za serviranje build-ovanih fajlova na portu 80. |
| **README.md** | Opis Vite + React projekta. |
| **public/vite.svg** | Javna ikonica (npr. za favicon). |

### 5.2 src/ – glavni izvorni kod

#### Ulazne tačke i globalni stilovi

| Fajl | Namena |
|------|--------|
| **main.jsx** | Ulazna tačka: učitava Redux Provider, ToastContainer, index.css i App.jsx; renderuje u #root. |
| **App.jsx** | Definiše BrowserRouter i sve rute: / (Landing), /prodavnica (ProtectedRoute), /login, /register, /cart, /checkout (ProtectedRoute). Uključuje Header i App.css. |
| **App.css** | Globalni stilovi za .app (flex, min-height). |
| **index.css** | Reset i osnovni stilovi (font, boje, body, linkovi, dugmad). |

#### store/ – Redux

| Fajl | Namena |
|------|--------|
| **index.js** | Kreira Redux store sa authReducer i cartReducer. |
| **authSlice.js** | Stanje: token, user. Akcije: setCredentials (čuva i u localStorage), logout. Pri učitavanju čita token/user iz localStorage. |
| **cartSlice.js** | Stanje: items (stavke korpe), totalItems. Akcije: setCart, clearCart, updateCartFromResponse – sinhronizacija sa odgovorima API-ja. |

#### services/

| Fajl | Namena |
|------|--------|
| **api.js** | Axios instanca sa baseURL na http://localhost:5000/api. Interceptor dodaje Authorization: Bearer <token> ako postoji. Funkcije: register, login, getProducts, getCart, addToCart, removeFromCart, checkout. |

#### components/

| Fajl | Namena |
|------|--------|
| **Header.jsx** | Navigacija: logo (link na /), Početna, Prodavnica i Korpa (samo ako je korisnik prijavljen), Prijavi se / Registracija ili email + Odjavi se. Učitava korpu pri prijavi. |
| **Header.module.css** | Stilovi za header, logo, nav, korpa badge, dugmad (Prijavi se, Registracija, Odjavi se). |
| **ProductCard.jsx** | Kartica proizvoda: slika, naziv, opis, cena, dugme „Dodaj u korpu”. Poziva API addToCart i ažurira Redux. |
| **ProductCard.module.css** | Stilovi kartice (slika, telo, cena, dugme). |
| **CartItem.jsx** | Jedna stavka u korpi: slika, naziv, cena × količina, dugme „Ukloni”. Poziva removeFromCart i ažurira Redux. |
| **CartItem.module.css** | Stilovi reda stavke u korpi. |
| **ProtectedRoute.jsx** | Ako nema tokena, preusmerava na /login (sa state.from za povratak). Inače renderuje children (npr. Prodavnica ili Checkout). |

#### pages/

| Fajl | Namena |
|------|--------|
| **Landing.jsx** | Početna stranica: hero sa pozadinom (slika patika), naslov, podnaslov, dugme „Pogledaj prodavnicu”; sekcija „Zašto mi?” (tri kartice); futer sa emailom. |
| **Landing.module.css** | Stilovi za hero (pozadinska slika, preliv), badge, dugme, features grid, futer. |
| **Prodavnica.jsx** | Stranica prodavnice: učitava proizvode preko getProducts(), prikazuje ih u mreži kao ProductCard. Zaštićena ruta (samo prijavljeni). |
| **Prodavnica.module.css** | Grid proizvoda (3 / 2 / 1 kolona zavisno od širine), naslov, podnaslov. |
| **Login.jsx** | Forma za prijavu (email, lozinka). Poziva login API, čuva token i user u Redux i localStorage, učitava korpu, preusmerava na from ili /. |
| **Register.jsx** | Forma za registraciju (email, lozinka). Poziva register API, čuva token/user, preusmerava na /. |
| **Auth.module.css** | Zajednički stilovi za Login i Register (kartica, forma, label, input, dugme). |
| **Cart.jsx** | Prikaz korpe: ako nije prijavljen – poruka i link na login; ako je prazna – link na prodavnicu; inače lista CartItem-a, ukupno, link „Završi kupovinu”. Učitava korpu sa API-ja pri mount-u. |
| **Cart.module.css** | Stilovi liste stavki, ukupno, dugme za checkout. |
| **Checkout.jsx** | Forma za završetak: adresa, broj telefona, ukupno, dugme „Potvrdi kupovinu”. Šalje checkout API sa address i phone, čisti korpu, prikazuje poruku uspeha i preusmerava na /. Zaštićena ruta. |
| **Checkout.module.css** | Stilovi za box, formu, inpute, dugme, poruku uspeha. |
| **Home.jsx** | Nije više korišćen kao početna (zamenjen sa Landing.jsx); može ostati kao rezerva ili se ukloniti. |
| **Home.module.css** | Stilovi za grid i naslov (ako se Home.jsx koristi). |

#### assets/

| Fajl | Namena |
|------|--------|
| **react.svg** | Ikona React-a (može se koristiti u komponentama). |

---

## 6. Kako se projekat pokreće

- **Bez Dockera:**  
  - Backend: u `backend` kreirati venv, `pip install -r requirements.txt`, kopirati `.env.example` u `.env`, pokrenuti PostgreSQL, zatim `python run.py`.  
  - Frontend: u `frontend/moj-projekat` pokrenuti `npm install` i `npm run dev`.  
  - Aplikacija: http://localhost:5173 (Vite), API: http://localhost:5000.

- **Sa Dockerom:**  
  - U root folderu projekta: `docker compose up --build`.  
  - Aplikacija: http://localhost:3000, API: http://localhost:5000.

Detaljnija uputstva su u **README-ECOMMERCE.md** i **README-DOCKER.md**.

---

## 7. Kako dobiti Word dokument (.docx)

Ovaj fajl je u formatu **Markdown** (.md). Da biste dobili Word dokument:

1. Otvorite **Microsoft Word**.
2. **File → Open** i izaberite fajl **Dokumentacija-projekta.md** (iz root foldera projekta).
3. Word će ga prikazati; možete ga uređivati.
4. **File → Save As** → izaberite format **Word Document (*.docx)** i sačuvajte.

Alternativa: koristite online konverter (npr. Markdown to DOCX) ili VS Code ekstenziju za export u .docx.

---

*Dokumentacija kreirana za projekat Patike Shop (Goljo).*
