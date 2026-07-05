# Digital Literacy Hub 🌾

> **Platform Literasi Digital untuk Masyarakat Desa**  
> Dikembangkan sebagai aplikasi KKN — Subtema 3: Penguatan Literasi Digital dan Transformasi Teknologi Masyarakat Desa

---

## 📋 Tentang Proyek

Digital Literacy Hub adalah aplikasi web berbasis modern yang bertujuan meningkatkan literasi digital masyarakat desa. Platform ini menyediakan akses belajar teknologi digital, panduan keamanan siber, asisten AI, layanan digital desa, dan banyak lagi — secara gratis untuk seluruh warga.

---

## 🛠️ Tech Stack

### Frontend
| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| Vue.js | 3.x | Framework utama |
| Vite | 8.x | Build tool |
| TypeScript | 6.x | Type safety |
| Vue Router | 5.x | Routing |
| Pinia | 3.x | State management |
| Tailwind CSS | 4.x | Styling |
| Axios | 1.x | HTTP client |
| VeeValidate | 4.x | Form validation |
| Zod | 4.x | Schema validation |

### Backend
| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| Node.js | 20.x | Runtime |
| Express.js | 5.x | Web framework |
| TypeScript | 6.x | Type safety |
| Prisma | 7.x | ORM |
| PostgreSQL | — | Database |
| JWT | — | Authentication |

---

## 📁 Struktur Proyek

```
digital-literacy-hub/
├── frontend/               # Vue 3 + Vite application
│   ├── src/
│   │   ├── assets/         # Images, icons, fonts
│   │   ├── components/     # Reusable UI components
│   │   ├── composables/    # Vue composables (hooks)
│   │   ├── layouts/        # Page layouts
│   │   ├── lib/            # Utilities (cn, etc.)
│   │   ├── router/         # Vue Router configuration
│   │   ├── services/       # API service layer
│   │   ├── stores/         # Pinia stores
│   │   ├── types/          # TypeScript types
│   │   └── views/          # Page components
│   ├── .env                # Environment variables
│   └── vite.config.ts
│
├── backend/                # Node.js + Express API
│   ├── src/
│   │   ├── constants/      # App constants
│   │   ├── database/       # Prisma client
│   │   ├── features/       # Feature modules (auth, users, dll.)
│   │   ├── middleware/      # Express middleware
│   │   ├── routes/         # API routes
│   │   └── shared/
│   │       ├── dto/        # Data Transfer Objects
│   │       ├── errors/     # Custom error classes
│   │       └── middleware/ # Shared middleware
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── .env                # Environment variables
│   └── tsconfig.json
│
├── .husky/                 # Git hooks
├── .prettierrc             # Code formatter config
├── package.json            # Root package
└── README.md
```

---

## 🚀 Panduan Menjalankan Lokal

### Prasyarat
- **Node.js** v20+
- **PostgreSQL** v15 (lokal, port 5432)
- **npm** v10+

### 1. Clone & Install

```bash
# Di root folder
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Konfigurasi Database

1. Buka PostgreSQL (pgAdmin 4 atau psql)
2. Buat database baru: `CREATE DATABASE digital_literacy_hub;`
3. Salin `.env.example` menjadi `.env` di folder `backend/`
4. Ubah `DATABASE_URL` sesuai kredensial PostgreSQL lokal Anda:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/digital_literacy_hub"
```

### 3. Jalankan Migrasi Prisma

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Jalankan Aplikasi

**Backend (terminal 1):**
```bash
cd backend
npm run dev
# API berjalan di: http://localhost:5000
# Health check: http://localhost:5000/api/v1/health
```

**Frontend (terminal 2):**
```bash
cd frontend
npm run dev
# Aplikasi berjalan di: http://localhost:5173
```

---

## 📡 API Endpoints

| Endpoint | Method | Keterangan |
|----------|--------|------------|
| `/api/v1/health` | GET | Health check |

> Endpoint lengkap akan ditambahkan seiring pengembangan fase berikutnya.

---

## 🧑‍💻 Tim Pengembang

Dikembangkan oleh mahasiswa KKN untuk masyarakat desa di Jawa Tengah.

---

## 📄 Lisensi

MIT License © 2024 Digital Literacy Hub
