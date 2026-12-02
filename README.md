# RAIS — Refugee Assistance Information System (UN SDG 10)
> **Empowering Displaced Communities through Unified, Secure & Fraud-Proof Humanitarian Aid Delivery**

Aligned with **United Nations Sustainable Development Goal 10 (Reduced Inequalities - Targets 10.2 & 10.7)**.

---

## 🚀 Quick Start Guide (Run with 1 Command)

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### 1. Install Dependencies
Open terminal inside this folder and run:
```bash
npm install
```

### 2. Start the Application
```bash
npm start
```

### 3. Open in Browser
Visit the single unified URL:
👉 **http://localhost:5000**

*(Both the React frontend UI and Express cloud backend API run concurrently under this single link)*

---

## 🔑 Pre-Configured Test Credentials

| Role | Email ID | Password | Key Responsibilities |
| :--- | :--- | :--- | :--- |
| **🏢 NGO Partner** | `ngo@rais.org` | `password123` | Crescent Relief International — Triage tickets, dispatch aid, issue digital vouchers |
| **🛡️ System Admin** | `admin@rais.org` | `password123` | UNHCR Auditor — Verify refugee identity certificates, monitor UN SDG 10 metrics |
| **⛺ Refugee Portal** | Register a new account or use existing | Any password | Submit food, healthcare, shelter requests & receive QR vouchers |

---

## 🌟 Key Features
- **Universal Persistent Cloud DB:** Data auto-saves to `server/data/database.json`. All registered users, tickets, and aid services stay intact even when shared across computers.
- **Digital QR Aid Vouchers:** Touchless QR vouchers (`RAIS-XXXXX-XXXX`) generated for approved requests.
- **Interactive Camp Aid Map:** Visual relief hub map showing food depots, mobile clinics, and warehouses.
- **UN SDG 10 Metrics:** Real-time calculation of family beneficiaries reached and fulfillment rates.
- **Bcrypt & JWT Security:** Salted credential hashing and stateless role-based authorization.

---

## 📁 Project Structure
```
├── dist/                # Pre-built production frontend assets
├── public/              # Static public assets & brand icons
├── server/              # Express.js Cloud Backend
│   ├── config/db.js     # Universal Database Engine
│   ├── data/            # Persistent storage (database.json)
│   ├── middleware/      # JWT authentication & RBAC
│   ├── routes/          # REST endpoints (auth, refugees, ngos, services, requests, stats)
│   └── index.js         # Unified server entry point (Port 5000)
├── src/                 # React 18 Frontend Source Code
│   ├── components/      # UI components, cards, AidMap, VoucherModal, Navbar
│   ├── context/         # AuthContext & DataContext with cloud API sync
│   ├── pages/           # Refugee, NGO, Admin, and Auth portal views
│   └── services/api.js  # Universal API client
├── PROJECT_REPORT.md    # Complete academic & technical documentation report
└── package.json         # Project scripts & dependencies
```

---
*Created for Humanitarian Aid Governance & UN SDG 10 Impact.*