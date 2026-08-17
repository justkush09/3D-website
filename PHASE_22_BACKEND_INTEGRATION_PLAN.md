# Phase 22 — Backend & System Integration Plan (PHASE_22_BACKEND_INTEGRATION_PLAN.md)
**Project Name**: Indian Minimalist — Production System Integration
**Architecture**: Vite 3D Frontend (`interior-studio`) + Next.js 14 Prisma Backend (`Minimalist interior`)
**Date**: 2026-08-16

---

## 1. System Architecture Overview

```
               ┌──────────────────────────────────────────────┐
               │    Vite + Vanilla JS ES Modules Frontend      │
               │   (270-frame Hero & 270-frame 3D Tour Canvas)  │
               └──────────────────────┬───────────────────────┘
                                      │
                         HTTP Requests / REST API (`/api/*`)
                                      │
               ┌──────────────────────▼───────────────────────┐
               │   Next.js 14 Server API Engine (`app/api/*`) │
               └──────┬───────────────┬───────────────┬───────┘
                      │               │               │
        ┌─────────────▼───┐     ┌─────▼─────┐   ┌─────▼─────────────┐
        │  Prisma ORM     │     │ Razorpay  │   │ External Handlers │
        │  Database       │     │ Server API│   │ (Calendar, Email, │
        │  (User, Lead,   │     │ (Orders & │   │  WhatsApp)        │
        │   Booking, etc.)│     │  HMAC)    │   └───────────────────┘
        └─────────────────┘     └───────────┘
```

---

## 2. API Endpoints & Route Mapping

### 2.1 — Consultation Submission & Photo Upload
- **`POST /api/consultation`**: Receives step details (property, rooms, service, style, budget, contact), validates input, creates/updates `User` and `Consultation` in Prisma DB with server-defined pricing, saves `UploadedImage` metadata, and returns `consultationId`.
- **`POST /api/uploads`**: Server-side file upload endpoint. Validates file MIME types (`image/jpeg`, `image/png`, `image/webp`), enforces 10MB maximum size limit, generates unique file names, saves files to server disk storage, creates `UploadedImage` DB record, and returns clean URL.

### 2.2 — Server-Authoritative Razorpay Payments
- **`POST /api/payments/create-order`**: Receives `consultationId`. Fetches price directly from Prisma `Consultation` record. Calls Razorpay API server-side to generate Razorpay Order ID. Returns `{ orderId, keyId, amount }`.
- **`POST /api/payments/verify`**: Receives `razorpayOrderId`, `razorpayPaymentId`, and `razorpaySignature`. Performs HMAC-SHA256 verification using `RAZORPAY_KEY_SECRET`. Updates `Payment` and `Consultation` status to `PAID`.
- **`POST /api/payments/webhook`**: Server webhook endpoint verifying `X-Razorpay-Signature` with idempotency checks to prevent duplicate booking confirmation or notification triggers.

### 2.3 — Real-Time Availability & Booking Engine
- **`GET /api/bookings/available-slots?date=YYYY-MM-DD`**: Queries existing `Booking` records in Prisma DB for the specified date (Asia/Kolkata timezone), excludes booked/held slots and past slots, and returns real-time availability.
- **`POST /api/bookings`**: Creates `Booking` record in DB linked to paid `Consultation`, locks time slot, and triggers notification handlers.

### 2.4 — Server-Side Admin Authentication & Data API
- **`POST /api/admin/login`**: Validates credentials server-side. Sets HTTP-only secure cookie `im_admin_session`.
- **`POST /api/admin/logout`**: Clears HTTP-only admin session cookie.
- **`GET /api/admin/data`**: Verifies HTTP-only cookie session. Queries Prisma database for live metrics (`revenue`, `leads`, `paidConsultations`, `upcomingConsultations`), `Leads`, `Consultations`, `Payments`, and `Bookings`. Returns live CRM dataset.

---

## 3. Database Schema Mapping (Prisma)
- **`User`**: `id`, `name`, `email`, `phone`, `createdAt`, `updatedAt`
- **`Lead`**: `id`, `name`, `phone`, `email`, `address`, `requirement`, `status`, `source`, `createdAt`
- **`Consultation`**: `id`, `userId`, `customerName`, `customerEmail`, `customerPhone`, `city`, `homeType`, `selectedRooms`, `style`, `budget`, `priceAmount`, `status`, `createdAt`
- **`UploadedImage`**: `id`, `consultationId`, `roomType`, `imageUrl`, `createdAt`
- **`Payment`**: `id`, `consultationId`, `razorpayOrderId`, `razorpayPaymentId`, `razorpaySignature`, `amount`, `status`, `createdAt`
- **`Booking`**: `id`, `consultationId`, `calendarEventId`, `bookingDate`, `startTime`, `endTime`, `status`, `createdAt`
- **`AnalyticsEvent`**: `id`, `eventType`, `path`, `metadata`, `createdAt`

---

## 4. Implementation Steps & Milestones
1. Configure Vite development proxy (`vite.config.js`) to proxy `/api` requests to Next.js API server (`http://localhost:3000`).
2. Implement file upload handler `/api/uploads/route.ts` in Next.js backend with 10MB size limit and image type enforcement.
3. Update `consultation-modal.js` to replace `localStorage` database simulation with live calls to `/api/consultation`, `/api/uploads`, `/api/bookings/available-slots`, `/api/payments/create-order`, `/api/payments/verify`, and `/api/bookings`.
4. Implement `/api/admin/login` with HTTP-only cookie authentication and connect `admin-dashboard.js` to `/api/admin/data`.
5. Create `.env.example` with comprehensive environment variables for all services.
6. Verify production build (`npm run build`).
