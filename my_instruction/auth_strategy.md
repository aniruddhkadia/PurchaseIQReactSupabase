# Authentication and Authorization Strategy for PurchaseIQ

This document outlines the recommended approach for adding login authentication, authorization (roles), and user data storage to the React + Supabase project (`PurchaseIQReactSupabase`).

## 1. Authentication (Login/Signup)

Supabase Auth provides a secure, out-of-the-box backend for managing users.

### The Strategy:

- **Provider:** Use Supabase's **Email/Password** authentication as the primary method (you can add OAuth providers like Google or GitHub later).
- **Client-Side:** Utilize the `@supabase/supabase-js` library (already installed) to process login and registration flows handling.
- **Session Management:** Supabase automatically manages session persistence using local storage, keeping users logged in across page refreshes.
- **JWT Token Handling:** Supabase issues a JWT access token on successful login/registration. This token can be accessed via `session.access_token` and sent in the `Authorization: Bearer <token>` header for authenticated API calls.
- **Extended User Profile Table:** Create a new table `public.user_profiles` (or `profiles`) with columns:
  - `id` UUID primary key (foreign key to `auth.users.id`)
  - `username` TEXT (unique)
  - `email` TEXT (unique, also stored in `auth.users`)
  - `phone` TEXT (optional)
  - `password_hash` TEXT (Supabase stores password securely; you typically don't store raw passwords)
  - `role` TEXT default `'user'`
  - `created_at` TIMESTAMP with time zone default `now()`
    This table will hold additional user attributes (username, phone) that are not part of the default auth schema.
- **Registration Flow:** When a user registers via `supabase.auth.signUp({ email, password })`, after a successful response, insert a row into `public.user_profiles` with the returned `user.id` and the extra fields (username, phone). This can be done in the client or via a Supabase Edge Function / Postgres trigger.
- **Security Note:** Never store raw passwords. Supabase Auth handles password hashing. The `password_hash` column is optional and only needed if you plan to manage passwords manually; otherwise, rely on Supabase Auth.

## 2. Storing User Data in a Table format

When a user registers using Supabase Auth, their core identity is stored in a hidden system schema (`auth.users`). To store application-specific data (like roles, names, profile pictures) and make it queryable, we use the **Public Profiles Pattern**.

### The Strategy:

Create a public table (`users` or `profiles`) linked to the hidden auth table.

1. **Table Structure (`public.profiles`):**
   - `id`: UUID (Primary Key) - **Crucial:** Must be a foreign key referencing `id` in the `auth.users` table.
   - `email`: Text
   - `full_name`: Text
   - `role`: Text (Default to `'user'`, can be changed to `'admin'`).
   - `created_at`: Timestamp (or timestamptz)

2. **Automating Data Sync (Database Triggers):**
   Instead of writing frontend code to create a profile after signup, use a **Postgres Trigger** in Supabase:
   - Create a trigger function that says: _"Whenever a new row is inserted into the hidden `auth.users` table, automatically insert a new row into the public `profiles` table with their ID, email, and a default role of 'user'."_

## 3. Authorization (Admin vs. User Permissions)

To securely control access to specific pages (Admin Dashboard vs. User Dashboard) and data, you must implement authorization on both the frontend and backend.

### Frontend Protection (React Protected Routes):

Create wrapper components targeting your `react-router-dom` configuration to enforce access.

- **Auth Guard:** A wrapper that checks if _any_ user is currently logged in. If not, redirects to the `/login` page.
- **Role Guard (Admin Route):** A wrapper that checks if the logged-in user's profile has `role === 'admin'`. If not, redirects them away (e.g., to `/unauthorized` or `/dashboard`).

_Example Concept:_

```jsx
<Route
  path="/admin"
  element={
    <RequireAdminRole>
      {" "}
      {/* Checks if user data has role: 'admin' */}
      <AdminDashboard />
    </RequireAdminRole>
  }
/>
```

### Backend Protection (Row Level Security - RLS):

Frontend protection is not enough; a technical user could still interact directly with your Supabase API. You must enforce security rules at the database level.

- Enable **Row Level Security (RLS)** on all tables in Supabase (e.g., `sales_orders`, `users`).
- Write **RLS Policies** based on the user's role.
- _Example Policy:_ "Only allow users to `UPDATE` the `sales_orders` table if the `id` of the current user corresponds to a row in the `profiles` table where `role` is `'admin'`."

## Summary Checklist for Implementation:

1. [ ] Configure Email/Password Auth in the Supabase Dashboard.
2. [ ] Create a `profiles` table in Supabase linking `auth.users(id)` to `profiles(id)`.
3. [ ] Add a `role` column to the `profiles` table (values: 'admin', 'user').
4. [ ] Write a Postgres Trigger to auto-create the profile row on user signup.
5. [ ] Implement React Router protected routes checking the database `role`.
6. [ ] Apply Supabase Row Level Security (RLS) policies to lock down data access based on role.
