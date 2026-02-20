# User Management Locators Reference

## Overview
Complete list of all locators identified from the ui-portal admin app for user management feature.

## Navigation Locators

| Element | Locator | Type | Description |
|---------|---------|------|-------------|
| Add User Button | `button:has-text("Add User")` | Button | Opens the add user drawer/modal |
| User Management Page | `/admin/user` | URL Path | Direct navigation to user management |

---

## Form Field Locators

### User Information Section

| Field | Input Selector | Label | Type | Required |
|-------|-----------------|-------|------|----------|
| First Name | `input[placeholder*="First"]` | "First Name" | `InputBase` | ✓ Yes |
| Last Name | `input[placeholder*="Last"]` | "Last Name" | `InputBase` | ✓ Yes |
| Email | `input[type="email"]` | "Email" | `InputBase` | ✓ Yes |
| Phone | `input[placeholder*="Phone"]` | "Phone Number" | `InputBase` | ✓ Yes |

### Address Section

| Field | Input Selector | Label | Type | Required |
|-------|-----------------|-------|------|----------|
| Address Line 1 | `input[name*="line1"]` | "Address Line 1" | `InputBase` | ✓ Yes |
| Address Line 2 | `input[name*="line2"]` | "Address Line 2" | `InputBase` | ✗ No |
| City | `input[placeholder*="City"]` | "City" | `InputBase` | ✓ Yes |
| State | `input[placeholder*="State"]` | "State" | `InputBase` | ✓ Yes |
| County | `input[placeholder*="County"]` | "County" | `InputBase` | ✓ Yes |
| Zipcode | `input[placeholder*="Zip"]` | "Zipcode" | `InputBase` | ✓ Yes |

### Additional Fields

| Field | Selector | Component Type | Required |
|-------|----------|-----------------|----------|
| Role | `input[role="combobox"]` | CustomSingleAutoComplete | ✓ Yes |
| Role Options | `[role="option"]` | Dropdown Options | - |
| User Photo/Avatar | `input[type="file"]` | ImageUpload | ✗ No |

---

## Form Action Buttons

| Button | Selector | Type | Action |
|--------|----------|------|--------|
| Save New User | `button[type="submit"]:has-text("Save")` | Submit | Create user |
| Update/Edit User | `button[type="submit"]:has-text("Update")` | Submit | Update user |
| Cancel | `button:has-text("Cancel")` | Button | Close form |

---

## User List/Table Locators

| Element | Selector | Description |
|---------|----------|-------------|
| User Table | `table, [role="table"]` | Main user list table |
| Table Row | `tr` | Individual user row |
| Table Cell | `td` | Table data cell |
| User Row (by email) | `tr:has-text("${email}")` | Find specific user row |
| Edit Button | `button:has-text("Edit")` | Edit user in row |
| Delete Button | `button:has-text("Delete")` | Delete user in row |

---

## Page-Level Locators

| Element | Selector | Description |
|---------|----------|-------------|
| Search Box | `input[placeholder*="Search User"]` | User search field |
| Drawer Container | `[role="presentation"]` | Modal/Drawer wrapper |
| Success Modal | `[role="dialog"]` | Success notification dialog |
| Error Message | `h5, .error, [role="alert"]` | Error message display |

---

## Form Validation & Error Locators

| Element | Selector | Description |
|---------|----------|-------------|
| Error Container | `h5:has-text("error")` | Field error message |
| Validation Error H5 | `h5` | Typography element for errors |
| Error Alert Role | `[role="alert"]` | ARIA alert for errors |
| Error Class | `.error` | Error styling class |

---

## Alternative Selectors (Fallbacks)

### Input Fields
```
// First Name
- input[placeholder*="First"]
- input[placeholder*="first"]
- input[name*="firstName"]

// Last Name
- input[placeholder*="Last"]
- input[placeholder*="last"]
- input[name*="lastName"]

// Email
- input[type="email"]
- input[placeholder*="Email"]
- input[placeholder*="email"]
- input[name*="email"]

// Phone
- input[placeholder*="Phone"]
- input[placeholder*="phone"]
- input[name*="phone"]

// Address
- input[name*="line1"]
- input[name*="line2"]
- input[placeholder*="Address"]
- input[placeholder*="address"]

// City/State/County/Zip
- input[name*="city"]
- input[name*="state"]
- input[name*="county"]
- input[name*="zipcode"]
```

### Buttons
```
// Add User
- button:has-text("Add User")
- [aria-label="Add User"]
- .addButtonStyle

// Save
- button[type="submit"]:has-text("Save")
- button:has-text("Save")

// Cancel
- button:has-text("Cancel")
- [aria-label="Cancel"]
```

---

## React Form Controller Pattern

### Key Form Fields in Code
The form uses `react-hook-form` with `Controller` components:

```typescript
// Field Names in Form Control
- firstName
- lastName
- email
- phone
- address.line1
- address.line2
- address.city
- address.state
- address.county
- address.zipcode
- roleName (object with uuid and name)
```

### Form Validation Schema
Located in: `apps/admin/src/components/user-management/validation.ts`
- Uses Yup validation schema
- All fields above are validated based on `setAddEditUserSchema`

---

## API Endpoints (for reference)

| Operation | Endpoint | Method |
|-----------|----------|--------|
| Create User | `/api/users` | POST |
| Update User | `/api/users/{uuid}` | PUT |
| Get All Users | `/api/users?page=0&size=10` | GET |
| Delete User | `/api/users/{uuid}` | DELETE |
| Get User by UUID | `/api/users/{uuid}` | GET |

---

## Data Structure

### User Object (Create/Update Request)
```json
{
  "active": true,
  "firstname": "string",
  "lastname": "string",
  "email": "string",
  "roleUuid": "string",
  "phone": "string (digits only)",
  "address": {
    "line1": "string",
    "line2": "string",
    "city": "string",
    "state": "string",
    "county": "string",
    "zipcode": "string"
  },
  "category": "ADMIN",
  "avatar": "base64 string or null"
}
```

---

## Testing Tips

1. **Phone Formatting**: Phone numbers are automatically formatted - use `(555) 123-4567` format
2. **Email**: Must be unique - generate dynamic emails using timestamp
3. **Role Selection**: Requires API call - ensure roles are loaded before selecting
4. **Success Confirmation**: After save, check for:
   - Success modal dialog
   - User appears in table
   - Toast/snackbar notification
5. **Drawer Animation**: Add delays after opening/closing for animations
6. **Form Validation**: All required fields trigger validation errors if empty

---

## File Locations in Repository

- Form Component: `ui-portal/apps/admin/src/components/user-management/addEditUserModal.tsx`
- User List: `ui-portal/apps/admin/src/components/user-management/usersList.tsx`
- Index/Main: `ui-portal/apps/admin/src/components/user-management/index.tsx`
- Constants: `ui-portal/apps/admin/src/components/user-management/constant/`
- Validation: `ui-portal/apps/admin/src/components/user-management/validation.ts`

---

## Notes

- Drawer opens with animation (add 1 second delay after opening)
- Role is a custom autocomplete that requires API call to load options
- Phone number is formatted client-side
- Address uses Google Maps integration (GoogleMapAddress component)
- Image upload accepts only JPEG and PNG formats
- Form preserves data in memory - clearing browser cache may reset form state
