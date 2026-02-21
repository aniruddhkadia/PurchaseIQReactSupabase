# Authentication Pages Overview

When implementing the authentication strategy for **PurchaseIQ**, you will typically need the following pages (or route components) in the React application.

## Public (Unauthenticated) Pages

| Page                             | Route             | Description                                                                                                                                            |
| -------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Login**                        | `/login`          | Form for email + password (or OAuth). Calls `supabase.auth.signIn` and stores the session/JWT.                                                         |
| **Register / Sign‑up**           | `/register`       | Collects email, password, **username**, **phone** (and any extra fields). Calls `supabase.auth.signUp` then inserts a row into `public.user_profiles`. |
| **Password Reset** (optional)    | `/reset-password` | Allows users to request a password‑reset email via Supabase.                                                                                           |
| **Landing / Welcome** (optional) | `/`               | Public home page that links to **Login** and **Register**.                                                                                             |

## Protected (Authenticated) Pages

| Page                       | Route        | Access                                                                      |
| -------------------------- | ------------ | --------------------------------------------------------------------------- |
| **User Dashboard**         | `/dashboard` | Any authenticated user (`role = 'user'` or `'admin'`).                      |
| **Admin Dashboard**        | `/admin`     | Only users with `role = 'admin'`. Guarded by a role‑check component.        |
| **Profile / Settings**     | `/profile`   | Authenticated user can view/edit their own profile (username, phone, etc.). |
| **Logout** (button/action) | –            | Clears the Supabase session and redirects to `/login`.                      |

## Optional Helper Pages

- **Email Verification** – Shown after sign‑up if email confirmation is enabled.
- **Unauthorized / Access‑Denied** – Friendly message when a user without the required role tries to access a protected route.
- **Loading / Splash** – UI shown while the app checks for an existing session on startup.

## How the Pages Fit Together (high‑level flow)

1. User lands on the public page (`/`).
2. If not authenticated, they navigate to **Login** or **Register**.
3. On successful login/registration Supabase returns a JWT (`session.access_token`). The app stores it and redirects to the appropriate protected page (`/dashboard` or `/admin`).
4. Protected routes use a **route‑guard** (e.g., a `RequireAuth` or `RequireAdmin` component) that checks the session and, for admin routes, verifies the `role` from `user_profiles`.
5. **Logout** clears the session and sends the user back to `/login`.

---

### Quick Checklist for Implementation

- [ ] Create **Login** page (`/login`).
- [ ] Create **Register** page (`/register`) with extra fields (username, phone).
- [ ] Add **User Dashboard** (`/dashboard`).
- [ ] Add **Admin Dashboard** (`/admin`) with role‑based guard.
- [ ] Add **Profile** page (`/profile`).
- [ ] (Optional) Add **Password Reset**, **Email Verification**, **Unauthorized**, and **Loading** pages.
- [ ] Implement a **route‑guard** component that checks authentication and role before rendering protected routes.
