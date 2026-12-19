# EcoCart (EC)

A low-cost retrofit kit and three-tier digital system (customer, vendor, admin) for street-food vendor health and safety.

## Repository Structure

```text
Eco-Cart/
├── apps/
│   ├── customer/   # Customer-facing QR menu, energy telemetry, and simulated UPI ordering app
│   ├── vendor/     # Vendor tablet console for posting dishes/photos/prices, live orders, and cart sensors
│   └── admin/      # Municipal & fleet intelligence dashboard for city-wide monitoring and EMI tracking
└── README.md
```

## Getting Started

Each app is a standalone static Vite + React + Tailwind CSS project. Run any app locally using Node.js:

### 1. Customer App (`/apps/customer`)

```bash
cd apps/customer
npm install
npm run dev
```

### 2. Vendor App (`/apps/vendor`)

```bash
cd apps/vendor
npm install
npm run dev
```

### 3. Admin App (`/apps/admin`)

```bash
cd apps/admin
npm install
npm run dev
```

To build and serve any app in production with Node.js:

```bash
npm run build
npm start
```
