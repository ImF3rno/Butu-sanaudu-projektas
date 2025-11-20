# BUTŲ NUOMOS VERSLO SĄNAUDŲ ADMINISTRAVIMAS  
Moderni nuomos administravimo sistema, skirta butų savininkams, nuomininkams ir administratoriui.  
Sistema centralizuoja visas nuomos operacijas: sutartis, sąskaitas, mokėjimus, tiekėjus, išlaidas, priskyrimus ir ataskaitas.

Projektas kurtas naudojant **Node.js (Express)**, **MySQL**, **React (Vite)** ir **REST API** architektūrą.

---

# 📌 Turinys
- [Sistemos funkcionalumas](#sistemos-funkcionalumas)
- [Technologijos](#technologijos)
- [Projekto struktūra](#projekto-struktūra)
- [Rolės ir leidimai](#rolės-ir-leidimai)
- [Diegimo instrukcijos](#diegimo-instrukcijos)
- [API dokumentacija (pilna)](#api-dokumentacija-pilna)
  - [Autentifikacija](#autentifikacija)
  - [Vartotojai](#vartotojai-users)
  - [Rolės](#rolės-roles)
  - [Butai (Apartments)](#butai-apartments)
  - [Tiekėjai](#tiekėjai-providers)
  - [Išlaidų kategorijos](#išlaidų-kategorijos-expense_categories)
  - [Nuomos sutartys](#nuomos-sutartys-leases)
  - [Išlaidos](#išlaidos-expenses)
  - [Sąskaitos (Invoices)](#sąskaitos-invoices)
  - [Sąskaitų eilutės](#sąskaitų-eilutės-invoice_items)
  - [Mokėjimai](#mokėjimai-payments)
  - [Mokėjimų paskirstymas](#mokėjimų-paskirstymas-payment_allocations)
- [UI ir komponentai](#ui-ir-komponentai)
- [DB struktūra](#db-struktūra)
- [Kontaktai](#kontaktai)

---

# 🚀 **Diegimo instrukcijos**

### 1 Atsisiųsti priklausomybes
npm install

### 2 Sukurti `.env` failą:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=nuoma
JWT_SECRET=labaislaptasiraktas

### 3 Paleisti backend, frontend:
npm start

# 🧩 **Sistemos funkcionalumas**

### ✔ Administratorius gali:
- valdyti visus vartotojus  
- valdyti roles  
- valdyti butus  
- kurti ir redaguoti nuomos sutartis  
- matyti ir valdyti sąskaitas  
- matyti ir valdyti mokėjimus  
- pridėti sąnaudų kategorijas ir tiekėjus  
- atlikti visus CRUD veiksmus

### ✔ Savininkas (LANDLORD) gali:
- matyti **tik savo butus**
- matyti nuomininkus, priskirtus jo butams
- kurti išlaidas, matyti joms skirtas sąskaitas
- stebėti mokėjimų istoriją
- riboti vartotojų matomumą

### ✔ Nuomininkas (TENANT) gali:
- matyti savo priskirtą butą
- matyti tik savo sutartį
- matyti gautas sąskaitas ir mokėjimų likutį
- negali redaguoti nieko, tik peržiūrėti

---

# 🔧 **Technologijos**

### Backend:
- Node.js
- Express.js
- MySQL2 (pooling)
- bcryptjs (password hashing)
- JWT autentifikacija
- REST API

### Frontend:
- React (Vite)
- TailwindCSS
- React Router
- Custom komponentai: DataTable, JsonForm, Modal, Sidebar

### Kita:
- MySQL (MariaDB)
- ES Modules
- Role-based Security
- Deployment-friendly struktūra

# 🛡 **Rolės ir leidimai**

| Leidimas / Rolė | ADMIN | LANDLORD | TENANT |
|-----------------|-------|----------|--------|
| Matyti visus vartotojus | ✔ | ✘ | ✘ |
| Kurti vartotojus | ✔ | ✘ | ✘ |
| Redaguoti vartotojus | ✔ | ✘ | ✘ |
| Matyti butus | ✔ | ✔ (tik savo) | ✔ (tik priskirtą) |
| Sąskaitų valdymas | ✔ | ✔ | ✘ |
| Išlaidų valdymas | ✔ | ✔ | ✘ |
| Mokėjimų peržiūra | ✔ | ✔ | ✔ (tik savo) |
| Meniu (Sidebar) filtravimas | ✔ | pagal rolę | pagal rolę |

---

# 🔌 **API dokumentacija (PILNA)**

## AUTENTIFIKACIJA

### POST `/auth/login`
- Body: `{ email, password }`
- Grąžina: `{ token, user }`

### POST `/auth/register`
- Body: `{ name, email, phone, password }`
- Priskiria role_id = 3 (TENANT)

---

# 👥 **Vartotojai (users)**

### GET `/api/v1/users`
### GET `/api/v1/users/:id`
### POST `/api/v1/users`
### PUT `/api/v1/users/:id`
### DELETE `/api/v1/users/:id`

---

# 🏷 **Rolės (roles)**

### GET `/api/v1/roles`
### GET `/api/v1/roles/:id`
### POST `/api/v1/roles`
### PUT `/api/v1/roles/:id`
### DELETE `/api/v1/roles/:id`

---

# 🏠 **Butai (apartments)**

### GET `/api/v1/apartments`
### GET `/api/v1/apartments/:id`
### POST `/api/v1/apartments`
### PUT `/api/v1/apartments/:id`
### DELETE `/api/v1/apartments/:id`

---

# 🧾 **Tiekėjai (providers)**

### GET `/api/v1/providers`
### GET `/api/v1/providers/:id`
### POST `/api/v1/providers`
### PUT `/api/v1/providers/:id`
### DELETE `/api/v1/providers/:id`

---

# 📦 **Išlaidų kategorijos (expense_categories)**

### GET `/api/v1/expense-categories`
### GET `/api/v1/expense-categories/:id`
### POST `/api/v1/expense-categories`
### PUT `/api/v1/expense-categories/:id`
### DELETE `/api/v1/expense-categories/:id`

---

# 📜 **Nuomos sutartys (leases)**

### GET `/api/v1/leases`
### GET `/api/v1/leases/:id`
### POST `/api/v1/leases`
### PUT `/api/v1/leases/:id`
### DELETE `/api/v1/leases/:id`

---

# 🧾 **Išlaidos (expenses)**

### GET `/api/v1/expenses`
### GET `/api/v1/expenses/:id`
### POST `/api/v1/expenses`
### PUT `/api/v1/expenses/:id`
### DELETE `/api/v1/expenses/:id`

---

# 💳 **Sąskaitos (invoices)**

### GET `/api/v1/invoices`
### GET `/api/v1/invoices/:id`
### POST `/api/v1/invoices`
### PUT `/api/v1/invoices/:id`
### DELETE `/api/v1/invoices/:id`

---

# 📄 **Sąskaitų eilutės (invoice_items)**

### GET `/api/v1/invoice-items`
### GET `/api/v1/invoice-items/:id`
### POST `/api/v1/invoice-items`
### PUT `/api/v1/invoice-items/:id`
### DELETE `/api/v1/invoice-items/:id`

---

# 💰 **Mokėjimai (payments)**

### GET `/api/v1/payments`
### GET `/api/v1/payments/:id`
### POST `/api/v1/payments`
### PUT `/api/v1/payments/:id`
### DELETE `/api/v1/payments/:id`

---

# 🔄 **Mokėjimų paskirstymas (payment_allocations)**

### GET `/api/v1/payment-allocations`
### GET `/api/v1/payment-allocations/:id`
### POST `/api/v1/payment-allocations`
### PUT `/api/v1/payment-allocations/:id`
### DELETE `/api/v1/payment-allocations/:id`

---

# 🎨 **UI ir komponentai**

### Komponentai:
- `DataTable` – dinaminė lentelė
- `JsonForm` – automatinė formų generatoriaus sistema
- `Sidebar` – automatinis meniu pagal rolę
- `Landing Page` – karuselė + animacijos + fun facts + kontaktai
- `Login` / `Register` formos

---

# 🗄 **DB Struktūra**

### Būtini stulpeliai (visoms lentelėms):
- `created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
- `updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`

### Pagrindinės lentelės:
- `users`
- `roles`
- `apartments`
- `providers`
- `leases`
- `expenses`
- `expense_categories`
- `invoices`
- `invoice_items`
- `payments`
- `payment_allocations`
---

# 📞 Kontaktai

Šį projektą sukūrė **Gabrielius Jacevičius**