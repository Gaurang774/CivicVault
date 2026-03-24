# 🏛️ CivicVault — Smart Governance Platform

> **Digitize. Verify. Govern.**

CivicVault is a production-grade, AI-powered governance platform designed for government agencies and municipal bodies. It combines two core modules to transform how public institutions handle, secure, and manage official documents.

---

## 🧩 Modules

### 📥 DigiScan — Intelligent Document Digitization

DigiScan is the intake pipeline that converts physical documents into structured, searchable digital records.

- **OCR Extraction:** Automatically reads and extracts text from scanned PDFs
- **AI Classification:** Machine learning models auto-categorize documents by type (e.g., Resolution, Contract, Meeting Minutes) and department
- **Human-in-the-Loop Review:** AI suggestions are surfaced in a review UI where operators verify and correct before final submission
- **Pipeline Tracker:** Real-time visual progress of each scan through Upload → OCR → Classification → Review stages

### 🔐 DocVault — Secure Document Management

DocVault is the tamper-proof digital library where verified documents are stored and governed.

- **SHA-256 Hashing:** Every document gets a cryptographic fingerprint at upload time to detect any future tampering
- **Role-Based Access Control (RBAC):** Three roles — `Admin`, `Operator`, `Viewer` — with granular permissions
- **Access Levels:** Documents are tagged as `Public`, `Restricted`, or `Confidential`
- **Full-Text Search:** Search by title, department, type, tags, or any OCR-extracted content
- **Audit Trail:** Every action (view, download, edit, delete) is logged with timestamp and user identity

---

## 🛠️ Tech Stack

| Layer              | Technology                           |
| ------------------ | ------------------------------------ |
| **Framework**      | Next.js 16 (App Router, TypeScript)  |
| **Styling**        | TailwindCSS v4 + shadcn/ui          |
| **State**          | Zustand (sliced stores)              |
| **Data Fetching**  | TanStack Query v5 + Axios            |
| **File Upload**    | react-dropzone                       |
| **PDF Preview**    | react-pdf                            |
| **Auth (UI)**      | Custom RBAC with Zustand auth store  |
| **Charts**         | Recharts                             |
| **Animations**     | Framer Motion                        |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (dashboard)/           # Protected dashboard routes
│   │   ├── docvault/          # Document library & upload
│   │   ├── digiscan/          # New scan & review pipeline
│   │   └── admin/             # User management & audit logs
│   ├── layout.tsx             # Root layout with providers
│   └── globals.css            # Design tokens & theme
├── components/
│   ├── auth/                  # LoginForm
│   ├── digiscan/              # ScanUpload, PipelineTracker, OCRPreview, ClassifyResult, ConfirmSend
│   ├── docvault/              # DocTable, DocFilters, DocViewer, DocUploadForm
│   ├── layout/                # Sidebar, Topbar, RoleBadge
│   ├── shared/                # PageHeader, EmptyState, GlobalSearch, ConfirmDialog
│   ├── providers/             # ThemeProvider, QueryProvider
│   └── ui/                    # shadcn/ui primitives (button, card, table, etc.)
├── lib/
│   ├── api/                   # API service layers (docvault.api, digiscan.api)
│   ├── auth/                  # useAuth hook, permissions config
│   ├── mock/                  # Mock data for development
│   └── utils/                 # Formatters, hash utility
├── store/                     # Zustand stores (authStore, docStore, scanStore)
└── types/                     # TypeScript type definitions
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/Gaurang774/CivicVault.git
cd CivicVault/civicvault
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

Edit it with your values (see `.env.example` for all available variables).

### 4. Start the Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### 5. Build for Production

```bash
npm run build
npm run start
```

---

## 🔑 Mock Authentication (Development)

When `NEXT_PUBLIC_USE_MOCK=true`, the login page shows a dropdown to quickly switch between test users:

| User              | Role       | Permissions                              |
| ----------------- | ---------- | ---------------------------------------- |
| **Admin User**    | `Admin`    | Full access — manage users, audit, CRUD  |
| **Operator User** | `Operator` | Upload, scan, review, view documents     |
| **Viewer User**   | `Viewer`   | Read-only access to public documents     |

---

## 📋 Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create an optimized production build |
| `npm run start`   | Serve the production build           |
| `npm run lint`    | Run ESLint checks                    |

---

## 🎨 Design System

CivicVault uses a **Slate & Indigo** color palette with:
- Glassmorphic navigation (frosted-glass Sidebar & Topbar)
- Subtle mesh gradient backgrounds
- Full dark mode support via `next-themes`
- shadcn/ui component primitives for consistency

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes and test locally
3. Ensure `npm run build` passes with zero errors
4. Commit with a descriptive message
5. Push and open a Pull Request

---

## 📄 License

This project is private and proprietary. All rights reserved.
