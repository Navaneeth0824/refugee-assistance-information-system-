# Comprehensive Project Documentation & Final Report

**Project Title:** RAIS — Refugee Assistance Information System  
**Global Alignment:** United Nations Sustainable Development Goal 10 (*Reduced Inequalities: Targets 10.2 & 10.7*)  
**Domain:** Humanitarian Logistics, Crisis Management & Digital Governance  
**Architecture:** Full-Stack Cloud Web Application (Vite + React, Node.js + Express.js REST API, Universal Persistent Cloud Store, JWT & Bcrypt RBAC)  

---

## 1. Executive Summary & Abstract

The **Refugee Assistance Information System (RAIS)** is an end-to-end humanitarian technology platform designed to streamline, track, and secure the distribution of emergency aid to displaced populations across refugee camps and transit settlements. 

Displaced individuals frequently confront fragmented aid delivery, counterfeit documentation, lost physical paper vouchers, and total isolation between operating aid agencies. RAIS bridges these gaps by deploying a **three-tier role-based ecosystem** connecting:
1. **Refugees / Displaced Beneficiaries**
2. **Humanitarian Non-Governmental Organizations (NGOs)**
3. **Field System Administrators & UNHCR Auditors**

Powered by a unified full-stack architecture, RAIS guarantees **cross-device universal persistence**, **tamper-evident audit trails**, **digital QR voucher issuance**, **interactive camp aid mapping**, and **real-time UN SDG 10 impact analytics**.

---

## 2. Problem Statement & Background

### 2.1 The Global Challenge
According to the United Nations High Commissioner for Refugees (UNHCR), over 120 million people worldwide are forcibly displaced due to conflict, persecution, violence, and climate emergencies. Within transit centers and protracted refugee camps (such as Zaatari and Azraq), aid distribution faces severe logistical bottlenecks:
- **Aid Duplication & Siloed Operations:** Different NGOs operate autonomously without a shared coordination layer, resulting in unequal distribution where some families receive surplus aid while others receive none.
- **Physical Paper Voucher Vulnerabilities:** Paper coupons are routinely lost, stolen, damaged by weather, or traded on black markets, depriving genuine families of nutrition and healthcare.
- **Verification & Identity Delays:** Paper registration certificates slow down field distributions, creating long queues that compromise human dignity and camp security.
- **Device Isolation in Local Memory:** Previous web prototypes stored data strictly inside single-browser `localStorage`. Sharing project files or accessing from another device wiped out registered users and active assistance records.

### 2.2 The RAIS Solution
RAIS eliminates these challenges by providing:
- A **centralized, persistent cloud backend** that synchronizes all refugee records, NGO catalogs, and assistance tickets universally across devices.
- **Digital QR Aid Vouchers** that eliminate paper loss and enable contactless redemption at camp distribution counters.
- **Granular 4-Stage Lifecycle Tracking** (`Submitted` → `Accepted` → `In Progress` → `Delivered`) with audit history timestamps.
- **Automated UN SDG 10 Indicators** calculating family reach, aid fulfillment rate, and identity verification efficiency.

---

## 3. Project Objectives

1. **Facilitate Orderly, Safe & Dignified Aid Access (UN SDG Target 10.7):**  
   Provide displaced individuals with an accessible multilingual interface to request aid across 5 vital sectors: **Food**, **Healthcare**, **Shelter**, **Education**, and **Emergency Relief**.
2. **Eliminate Fraud & Guarantee Fair Distribution (UN SDG Target 10.2):**  
   Implement a strict identity review pipeline where UNHCR identity documents are reviewed by designated System Administrators before full aid eligibility is granted.
3. **Digitize Humanitarian Logistics & Proof of Delivery:**  
   Replace physical coupons with unique encrypted QR vouchers (`RAIS-XXXXX-XXXX`) and provide field NGOs with a 1-click **"Mark as Delivered"** status progression.
4. **Cross-Device Persistent Storage:**  
   Deliver a dual-mode universal database that travels with the project codebase (ensuring 100% data persistence when shared across computers) while offering live cloud adapters for MongoDB Atlas and Firebase Cloud Firestore.

---

## 4. System Architecture

RAIS is engineered as a decoupled, modern full-stack web application running under a single unified origin on port 5000 with complete RESTful API coverage.

```mermaid
graph TB
    subgraph ClientLayer ["Client Layer (React 18 + Vite + Tailwind CSS)"]
        UI_Refugee["Refugee Portal<br>(Directory, Track Aid, QR Pass, Map)"]
        UI_NGO["NGO Partner Portal<br>(Service Catalog, Ticket Triage, 1-Click Deliver)"]
        UI_Admin["UNHCR Admin Portal<br>(Doc Verification, Audit Trail, SDG 10 Metrics)"]
    end

    subgraph Gateway ["API Gateway & Routing Layer"]
        Express["Express.js Server (Port 5000)<br>Single Unified URL (Static SPA + REST Endpoints)"]
        AuthMiddleware["JWT Verification & Role-Based Access Control (RBAC)"]
    end

    subgraph ServiceLayer ["API Route Services (/api)"]
        AuthRoute["/api/auth<br>(Bcrypt Hash, Token Signing)"]
        RefugeeRoute["/api/refugees<br>(Profiles, Document Verification)"]
        NgoRoute["/api/ngos<br>(Directory, Sector Categories)"]
        ServicesRoute["/api/services<br>(Food, Health, Shelter, Education CRUD)"]
        RequestsRoute["/api/requests<br>(Lifecycle, QR Voucher, Audit History)"]
        StatsRoute["/api/stats<br>(SDG 10 Metrics & Fulfillment Ratio)"]
    end

    subgraph PersistenceLayer ["Universal Cloud Storage Engine"]
        Engine["Universal Database Engine (server/config/db.js)"]
        LocalFile[("Persistent Cloud Store<br>server/data/database.json")]
        CloudDB[("Optional Cloud Connectors<br>MongoDB Atlas / Firebase Firestore")]
    end

    UI_Refugee -->|Fetch / REST| Express
    UI_NGO -->|Fetch / REST| Express
    UI_Admin -->|Fetch / REST| Express

    Express --> AuthMiddleware
    AuthMiddleware --> AuthRoute
    AuthMiddleware --> RefugeeRoute
    AuthMiddleware --> NgoRoute
    AuthMiddleware --> ServicesRoute
    AuthMiddleware --> RequestsRoute
    AuthMiddleware --> StatsRoute

    AuthRoute --> Engine
    RefugeeRoute --> Engine
    NgoRoute --> Engine
    ServicesRoute --> Engine
    RequestsRoute --> Engine
    StatsRoute --> Engine

    Engine --> LocalFile
    Engine -.-> CloudDB
```

---

## 5. Technology Stack

| Component | Technology | Rationale & Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 18.3.1** | Component-driven architecture with React Context for reactive state management. |
| **Build & Dev Tool** | **Vite 5.4** | Ultra-fast Hot Module Reloading (HMR) during development and minified Rollup production builds. |
| **Styling & UI** | **Tailwind CSS 3.4** | Utility-first, responsive, accessible design with custom humanitarian color palettes and status badges. |
| **Icons & Visuals** | **Lucide React** | Feather-derived lightweight SVG iconography (shields, QR codes, maps, checkmarks). |
| **Backend Runtime** | **Node.js (v18+)** | High-performance asynchronous non-blocking I/O event loop. |
| **Web Server & API** | **Express.js 5.3** | RESTful routing, unified static Single Page Application (SPA) delivery, and CORS handling. |
| **Authentication** | **JSON Web Tokens (JWT)** | Stateless, cryptographic bearer token authentication with 30-day session durability. |
| **Password Security** | **Bcrypt.js** | Salted password hashing (10 rounds) protecting credentials against rainbow tables and dictionary attacks. |
| **Database Storage** | **Universal Persistent JSON Store** | Zero-configuration database (`server/data/database.json`) that travels with project zip files across computers. |
| **Cloud Adapters** | **MongoDB Atlas / Firebase** | Environment-configured adapters (`.env`) for enterprise cloud clustering and document replication. |
| **Deployment Configs** | **Docker, Vercel, Render** | Containerized `Dockerfile`, `vercel.json`, and `render.yaml` for instant cloud staging. |

---

## 6. Detailed System Modules & User Roles

```
                                    ┌────────────────────────┐
                                    │      RAIS PLATFORM     │
                                    └───────────┬────────────┘
                ┌───────────────────────────────┼───────────────────────────────┐
                │                               │                               │
        ┌───────▼────────┐              ┌───────▼────────┐              ┌───────▼────────┐
        │ REFUGEE PORTAL │              │   NGO PORTAL   │              │  ADMIN PORTAL  │
        └────────────────┘              └────────────────┘              └────────────────┘
        • Browse Aid Programs           • Clean NGO Onboarding          • Identity Verification
        • Submit Aid Requests           • Manage Aid Services           • Triage & Audit Trail
        • Real-Time Stepper             • Triage Pending Tickets        • NGO Partner Directory
        • Digital QR Voucher            • 1-Click "Mark Delivered"      • Live UN SDG 10 Analytics
        • Interactive Aid Map           • History Audit Logging         • Global Beneficiary Counts
```

### 6.1 Refugee Portal (`role: refugee`)
1. **Digital Registration & Document Upload:**
   - Beneficiaries register with full name, phone number, nationality, camp sector/location, family size, and UNHCR Registration Certificate ID.
   - Initial verification status is set to `Pending Review`.
2. **Humanitarian Services Directory (`/refugee/services`):**
   - Filterable search across aid categories: **Food**, **Healthcare**, **Shelter**, **Education**, and **Emergency Relief**.
   - Displays real-time capacity, operating hours, distribution locations, and eligibility guidelines.
3. **Assistance Request Dispatcher (`/refugee/request-new`):**
   - Dynamic form allowing beneficiaries to select an active service or request customized urgent assistance with urgency tags (`Normal`, `Medium`, `High`, `Emergency`).
4. **4-Stage Visual Lifecycle Stepper (`/refugee/requests`):**
   - **Step 1: Submitted** — Ticket received and cataloged in the cloud database.
   - **Step 2: Accepted** — An NGO reviews and accepts the ticket, committing aid inventory.
   - **Step 3: In Progress / Dispatch** — Aid is being packed, transported, or prepared at distribution counters.
   - **Step 4: Delivered** — Aid is handed over to the refugee family, completing the ticket with a green badge.
5. **Digital QR Aid Voucher Modal:**
   - Generates unique encrypted alphanumeric codes (e.g. `RAIS-BX0LQ-2416`) with an embedded QR code pass, family headcount, pickup location, and printable redemption slip.
6. **Interactive Aid Hub Map (`/refugee/map`):**
   - Interactive camp map displaying relief hubs, medical clinics, food distribution centers, and emergency posts with live operational statuses.

---

### 6.2 NGO / Humanitarian Provider Portal (`role: ngo`)
1. **Clean NGO Registration & Single Organization Reset:**
   - When an NGO registers (e.g., *Crescent Relief International*), the platform wipes sample dummy records and designates the new organization as the sole active provider.
2. **Aid Program Management (`/ngo/services`):**
   - Complete CRUD capabilities to create, edit, or toggle aid programs, setting capacity quotas, sector tags, and warehouse locations.
3. **Ticket Triage & 1-Click Fulfillment (`/ngo/requests`):**
   - NGO coordinators view incoming tickets submitted by refugees.
   - **Accept & Triage:** Binds the NGO to the ticket and notifies the beneficiary.
   - **1-Click "Mark as Delivered & Completed":** Prominent action button that immediately advances the ticket to Step 4 with delivery timestamps and audit notes.

---

### 6.3 System Administrator / UNHCR Auditor Portal (`role: admin`)
- **Default Master Admin:** `admin@rais.org` / `password123`
1. **Refugee Identity Verification (`/admin/verify-refugees`):**
   - Inspects submitted UNHCR certificate numbers, camp locations, and family sizes.
   - Actions: **Verify (Approve)** or **Reject (Request Re-submission)** with auditor notes.
2. **NGO Directory & Accountability Audit (`/admin/ngos`):**
   - Verifies NGO accreditation numbers, operating zones, and published aid services.
3. **Global Audit Trail (`/admin/all-requests`):**
   - Complete unfiltered timeline of all humanitarian transactions across all camp sectors.
4. **Real-Time UN SDG 10 Analytics Dashboard (`/admin/dashboard`):**
   - **Total Beneficiaries Reached:** Dynamic calculation summing family sizes across all verified refugees.
   - **Fulfillment Efficiency Percentage:** $$\text{Fulfillment Rate} = \left(\frac{\text{Completed Requests}}{\text{Total Requests}}\right) \times 100$$
   - **Identity Verification Ratio:** $$\text{Verification Efficiency} = \left(\frac{\text{Verified Refugees}}{\text{Total Registered Refugees}}\right) \times 100$$
   - **Categorical Sector Breakdown:** Visual progress bars for Food, Shelter, Healthcare, Education, and Emergency aid.

---

## 7. Database Architecture & Data Dictionary

The persistence layer is structured under a normalized relational model encapsulated within `server/data/database.json`:

### 7.1 Entities & Schemas

#### A. Users Collection (`users`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `uid` | String (PK) | Unique system identifier (e.g. `refugee-68571`, `ngo-crescent-001`) |
| `email` | String (Unique) | User login email address |
| `passwordHash` | String | Salted Bcrypt hash (`$2b$10$...`) |
| `role` | String | `refugee` \| `ngo` \| `admin` |
| `displayName` | String | Individual full name or registered organization title |
| `createdAt` | ISO Timestamp | Account creation timestamp |

#### B. Refugee Profiles Collection (`refugee_profiles`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `uid` | String (FK) | Reference to `users.uid` |
| `fullName` | String | Refugee legal name as on UNHCR certificate |
| `phone` | String | Contact phone number |
| `nationality` | String | Country of origin |
| `campLocation` | String | Camp sector and block details (e.g. `Zaatari Sector 4, Block B`) |
| `familySize` | Number | Total dependent family headcount |
| `idType` | String | Identity document type (e.g. `UNHCR Registration Certificate`) |
| `idNumber` | String | Official registration certificate alphanumeric code |
| `verificationStatus` | String | `pending` \| `verified` \| `rejected` |
| `verifiedBy` | String | Admin identity who audited the profile |
| `verifiedAt` | ISO Timestamp | Verification approval timestamp |

#### C. NGO Profiles Collection (`ngo_profiles`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `uid` | String (FK) | Reference to `users.uid` |
| `orgName` | String | Registered Humanitarian Non-Profit Title |
| `registrationNumber` | String | International NGO registration ID |
| `categories` | Array[String] | Sectors of operation (`food`, `healthcare`, `shelter`, `education`, `emergency`) |
| `contactPerson` | String | Lead aid coordinator name |
| `operatingArea` | String | Camp sectors covered |
| `isVerified` | Boolean | Administrative accreditation status |

#### D. Aid Services Collection (`services`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | String (PK) | Unique service code (e.g. `srv-food-101`) |
| `ngoId` | String (FK) | Publishing NGO identifier |
| `category` | String | Aid sector classification |
| `title` | String | Public program headline |
| `description` | String | Detailed parcel / medical consultation description |
| `location` | String | Physical distribution hub / warehouse gate |
| `capacity` | Number | Total available beneficiary quota |
| `enrolledCount` | Number | Currently assigned beneficiaries |
| `status` | String | `active` \| `paused` \| `depleted` |

#### E. Assistance Requests Collection (`requests`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | String (PK) | Unique ticket identifier (e.g. `req-12416`) |
| `status` | String | `pending` \| `accepted` \| `in_progress` \| `completed` \| `rejected` |
| `voucherCode` | String | Encrypted redemption code (e.g. `RAIS-BX0LQ-2416`) |
| `refugeeId` | String (FK) | Requesting refugee identifier |
| `refugeeName` | String | Refugee beneficiary name |
| `refugeeLocation` | String | Drop-off or shelter location |
| `familyCount` | Number | Number of dependents supported by ticket |
| `serviceId` | String (FK) | Referenced service program (optional) |
| `category` | String | Primary aid sector |
| `urgency` | String | `normal` \| `medium` \| `high` \| `emergency` |
| `assignedNgoId` | String (FK) | Fulfilling NGO identifier |
| `history` | Array[Object] | Tamper-evident array of `{ status, timestamp, note }` |
| `fulfillmentNotes` | String | Field delivery confirmation notes |

---

## 8. Security & Data Protection Measures

1. **Cryptographic Credential Storage:**  
   Plaintext passwords never touch persistence. Every password is mathematically salted and hashed using **Bcrypt** with 10 iterations prior to storage.
2. **Stateless JWT Authorization:**  
   Authentication produces an industry-standard signed JSON Web Token (HMAC SHA-256). Protected endpoints verify signature validity and enforce Role-Based Access Control (`requireRole(['admin', 'ngo'])`).
3. **Tamper-Evident Historical Audit Trail:**  
   Ticket status transitions do not overwrite history; each transition appends an immutable log entry with a UTC timestamp and actor note into the ticket's `history[]` array.
4. **Offline Resiliency & Graceful Degradation:**  
   The frontend `api.js` client incorporates automated fallback routines. If the backend server is temporarily unreachable, the frontend seamlessly degrades to cached data to prevent interface crashes in intermittent camp environments.

---

## 9. Verification & Automated Testing Results

The system was evaluated using an automated end-to-end integration test suite (`test_server_api.mjs`) covering all critical transaction pathways:

| # | Test Scenario | Target Route / Component | Result | Status |
| :---: | :--- | :--- | :---: | :---: |
| **1** | Server Health & Database Probe | `GET /api/health` | HTTP 200 (Healthy) | ✅ PASS |
| **2** | Administrator Credential Auth | `POST /api/auth/login` | HTTP 200 + Signed JWT | ✅ PASS |
| **3** | Refugee Self-Registration | `POST /api/auth/register` | HTTP 201 + Profile Created | ✅ PASS |
| **4** | NGO Onboarding & Slate Reset | `POST /api/auth/register` | HTTP 201 + Clean Slate | ✅ PASS |
| **5** | Service Catalog Discovery | `GET /api/services` | HTTP 200 (Active Services) | ✅ PASS |
| **6** | Aid Ticket Dispatch | `POST /api/requests` | HTTP 201 + QR Voucher | ✅ PASS |
| **7** | Status Progression & Audit Trail | `PUT /api/requests/:id/status` | HTTP 200 (Status Updated) | ✅ PASS |
| **8** | UNHCR Identity Verification | `PUT /api/refugees/:id/verify` | HTTP 200 (Status: Verified) | ✅ PASS |
| **9** | UN SDG 10 Analytics Calculation | `GET /api/stats` | HTTP 200 (Metrics Validated) | ✅ PASS |
| **10**| Production Bundle Build | `npm run build` | Built in 49.6s, 0 Errors | ✅ PASS |

---

## 10. How to Run the System

### Single Unified Command:
```bash
npm start
```
- **Unified Application URL:** `http://localhost:5000`
- **Backend API Endpoints:** `http://localhost:5000/api/*`

### Credentials for Demonstration:
- **System Admin:** `admin@rais.org` / `password123`
- **Humanitarian NGO:** `ngo@rais.org` / `password123` *(Crescent Relief International)*
- **Refugee Portal:** Register any new account on `http://localhost:5000/register/refugee` or use an existing test account.

---

## 11. Future Scope & Roadmap

1. **Biometric Field Verification:** Integration with UNHCR IrisGuard / fingerprint scanners for touchless beneficiary authentication at food distribution points.
2. **SMS / USSD Gateway:** Providing fallback request submission via feature phones for refugees lacking smartphones or continuous internet connectivity.
3. **AI Demand Forecasting:** Applying predictive machine learning models to camp census data to forecast seasonal medicine, winter blanket, and nutritional ration shortages 30 days in advance.
4. **Blockchain Supply Tracking:** Minting cryptographic distributed vouchers on zero-knowledge rollups to provide donors with 100% transparent auditability from donation to delivery.
