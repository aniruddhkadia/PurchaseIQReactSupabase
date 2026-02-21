# PurchaseIQ — Analytics Dashboard

A high-performance, premium E-commerce Analytics Dashboard designed for rapid business insights. Built with a focus on visual excellence and efficient data handling using React, TypeScript, and Supabase.

## 🚀 Core Features

- **Live Analytics Module**
  - **Revenue Trends**: Real-time monthly comparisons using Recharts Area Charts.
  - **Category Breakdown**: Interactive pie charts for product distribution.
  - **Purchase Funnel**: Visual representation of conversion stages from view to purchase.
  - **Customer Segments**: Tracking new vs. returning customer growth.

- **Sales & Inventory Management**
  - **Advanced Sales Table**: Implements server-side windowing (`.range`) for handling large datasets efficiently.
  - **Smart Product Catalog**: Automatic aggregation of metrics (Total Revenue, Units Sold) from raw order data.
  - **CRM Insights**: Customer lifetime value (LTV) tracking and geographic distribution analysis.
  - **Deep Filtering**: Combined search, status, and date-range filtering across all modules.

- **Premium UX & Design**
  - **Custom Design System**: Adaptive Dark/Light theme support via CSS variables.
  - **Glassmorphism UI**: Semi-transparent surfaces with backdrop-filters for a modern look.
  - **Responsive Layout**: Optimized for both high-resolution desktops and mobile views.
  - **Dynamic Header**: Quick access to user profile and global settings.

- **Enterprise-Grade Auth & RBAC**
  - **Role-Based Access Control**: Granular permissions across 6 distinct roles (Super Admin, Manager, Executive, Finance, Warehouse, Viewer).
  - **Secure Authentication**: Integrated Supabase Auth with custom metadata synchronization.
  - **Admin Management Suite**: Specialized dashboard for managing user roles, permissions, and profile details.
  - **Row Level Security (RLS)**: Database-enforced data isolation ensuring users only see what they are permitted to.

## 🛠 Tech Stack

- **Framework**: [React 18+](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [Supabase](https://supabase.com/)
- **Styling**: Vanilla CSS (Custom Variable-based System)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Navigation**: [React Router v6](https://reactrouter.com/)

## 📋 Prerequisites

- Node.js 18 or higher
- npm / yarn / pnpm
- Supabase Project (URL and Anon Key)

## ⚙️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd PurchaseIQ
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🔐 Seeded User Credentials (RBAC Testing)

Use these credentials to log in and verify the **Row Level Security (RLS)** policies and UI restrictions implemented for each role.

| Role                   | Email Address          | Password    | Description                                                               |
| :--------------------- | :--------------------- | :---------- | :------------------------------------------------------------------------ |
| **Super Admin**        | `superadmin@gmail.com` | `Admin@123` | Full system access to all data and actions.                               |
| **Purchase Manager**   | `manager@gmail.com`    | `Admin@123` | Managerial access; can approve orders and view all records.               |
| **Purchase Executive** | `executive@gmail.com`  | `Admin@123` | Can create orders; can only see/edit their own "Draft" orders.            |
| **Finance**            | `finance@gmail.com`    | `ADmin@123` | Can view all orders; restricted to updating Payment Status only.          |
| **Warehouse**          | `warehouse@gmail.com`  | `ADmin@123` | Can only see "Approved" orders; restricted to updating Order Status only. |
| **Viewer**             | `viewer@gmail.com`     | `ADmin@123` | Read-only access to all approved and pending data.                        |

## Project Structure

```text
src/
├── components/     # Reusable UI & Layout components
│   ├── auth/       # Login and Registration specialized components
│   ├── charts/     # Data visualizations (Recharts)
│   ├── layout/     # Header, Sidebar, Wrapper
│   └── ui/         # Theme toggles, filters, modals
├── contexts/       # React Context providers (AuthContext)
├── data/           # Mock data and static constants
├── lib/            # Supabase client & core utilities
├── pages/          # Primary view components (Analytics, Admin, Orders, etc.)
├── services/       # Functional logic (fetchOrders, user management)
├── styles/         # Global design system & Auth-specific styling
└── utils/          # Formatting and helper functions
supabase/           # Database migrations and trigger definitions
```

## ⚠️ Key Implementation Notes

- **Server-Side Pagination**: The Sales Orders page uses `orderService.ts` to execute filtered range queries directly on Supabase, ensuring the browser only processes the visible portion of the dataset.
- **Client-Side Aggregation**: Product and Customer metrics are calculated dynamically from order history to provide real-time business intelligence without redundant database tables.
- **Theme Persistence**: Visual preferences are stored in local storage and applied via `data-theme` attributes on the root element.
- **Database-Level Profile Integrity**: Uses a Postgres `SECURITY DEFINER` trigger to automatically create `user_profiles` records upon account signup, ensuring data consistency even if frontend operations fail.
- **RLS Policy Architecture**: Implements complex policies that check user roles (e.g., `role = 'admin'`) to grant CRUD permissions dynamically across the platform.

---

© 2026 PurchaseIQ. All rights reserved.
