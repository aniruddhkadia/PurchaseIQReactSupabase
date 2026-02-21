# 🏗️ Role-Based Access – Purchase Order System

## Role Permissions Matrix

| Role               | Create PO | Approve PO | Edit PO    | View Access   | Payment Access |
| ------------------ | --------- | ---------- | ---------- | ------------- | -------------- |
| Super Admin        | ✅        | ✅         | ✅         | ✅ (All)      | ✅             |
| Purchase Manager   | ✅        | ✅         | ✅         | ✅ (All)      | ❌             |
| Purchase Executive | ✅        | ❌         | Draft Only | Own Only      | ❌             |
| Finance            | ❌        | ❌         | ❌         | ✅ (All)      | ✅             |
| Warehouse          | ❌        | ❌         | Update GRN | Approved Only | ❌             |
| Viewer             | ❌        | ❌         | ❌         | Read Only     | ❌             |

---

## Role Descriptions

### Super Admin

- Full system access
- Manage users and roles
- Approve, edit, and delete any Purchase Order
- Full financial access

### Purchase Manager

- Create and approve Purchase Orders
- Edit all POs
- View all records
- No direct payment control

### Purchase Executive

- Create new Purchase Orders
- Edit drafts only
- View own Purchase Orders
- Submit for approval

### Finance

- View all approved Purchase Orders
- Manage payment status
- No creation or editing rights

### Warehouse

- View approved Purchase Orders
- Update Goods Received Note (GRN)
- No financial or approval rights

### Viewer

- Read-only access
- No editing or approval permissions
