# User Creation Test Guide

## Quick Start

### Run User Management Tests (Comprehensive)
```bash
cd c:\Users\TTPL-LNVE15-0363\Cipher_Repo\Automation_Testing
npx playwright test tests/user-management.spec.js --project=chromium --workers=1
```

### Run Quick User Creation (Pre-configured Users)
```bash
npx playwright test tests/create-user.spec.js --project=chromium --workers=1
```

### Run Specific Test
```bash
npx playwright test tests/user-management.spec.js --project=chromium -g "UM_004"
```

---

## Available Test Cases

### User Management Tests (user-management.spec.js)

| Test ID | Test Name | Description |
|---------|-----------|-------------|
| UM_001 | Navigate to user management page | Verify user can navigate to user management |
| UM_002 | Add user button is visible | Verify add user button exists and is visible |
| UM_003 | Create user form opens | Verify add user form opens with input fields |
| UM_004 | Create user with all required fields | Create a user with complete information |
| UM_005 | Create user with minimal fields | Create user with only essential fields |
| UM_006 | Search for created user | Search for user in the user list table |
| UM_007 | Clear search results | Verify search can be cleared |
| UM_008 | Cancel user creation | Open form and cancel without saving |
| UM_009 | User list loads successfully | Verify user table loads with content |
| UM_010 | Form validation for empty fields | Verify form validates required fields |

### Quick User Creation Tests (create-user.spec.js)

| Test ID | Description |
|---------|-------------|
| CREATE_USER_1 | Create John Doe (john.doe@mailinator.com) |
| CREATE_USER_2 | Create Jane Smith (jane.smith@mailinator.com) |
| CREATE_USER_3 | Create Michael Johnson (michael.johnson@mailinator.com) |
| SUMMARY | Display results summary with statistics |

---

## Form Fields Reference

### Required Fields
- ✓ First Name
- ✓ Last Name
- ✓ Email
- ✓ Phone Number
- ✓ Address Line 1
- ✓ City
- ✓ State
- ✓ County
- ✓ Zipcode
- ✓ Role

### Optional Fields
- Address Line 2

### Upload Fields
- User Photo/Avatar (JPEG/PNG only)

---

## User Data Format

```javascript
const userData = {
  firstName: 'string',           // Required
  lastName: 'string',            // Required
  email: 'string@domain.com',    // Required, must be unique
  phone: '(555) 123-4567',       // Required, auto-formatted
  address: {
    line1: 'string',             // Required
    line2: 'string',             // Optional
    city: 'string',              // Required
    state: 'string',             // Required
    county: 'string',            // Required
    zipcode: 'string',           // Required
  },
  role: 'Admin',                 // Required, choose from available roles
};
```

---

## Running Tests with Different Options

### Headed Mode (See Browser)
```bash
npx playwright test tests/create-user.spec.js --project=chromium --headed
```

### Debug Mode
```bash
npx playwright test tests/create-user.spec.js --project=chromium --debug
```

### Single Worker (Sequential Execution)
```bash
npx playwright test tests/user-management.spec.js --workers=1
```

### Multiple Workers (Parallel Execution)
```bash
npx playwright test tests/user-management.spec.js --workers=4
```

### Generate Report
```bash
npx playwright show-report reports/html-report
```

---

## Adding New Users to Create

Edit `tests/create-user.spec.js` and add to `USERS_TO_CREATE` array:

```javascript
const USERS_TO_CREATE = [
  {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe.example@mailinator.com',  // Must be unique!
    phone: '(555) 555-5555',
    address: {
      line1: '999 Test Street',
      city: 'Boston',
      state: 'MA',
      county: 'Suffolk',
      zipcode: '02101',
    },
    role: 'Admin',  // Or other available role
  },
  // Add more users here...
];
```

---

## Email Generation Tips

### Using Mailinator (Free, No Sign-up)
```javascript
// Format: anything@mailinator.com
const email = `user_${Date.now()}@mailinator.com`;
```

### Using Other Services
```javascript
// Gmail (with + addressing)
const email = `yourname+test${Date.now()}@gmail.com`;

// Temp Mail
const email = `test${Date.now()}@tempmail.com`;
```

---

## Troubleshooting

### "Element not found" Error
- **Cause**: Locator doesn't match page element
- **Solution**: Check if form opened, add delay, verify selector in browser DevTools

### "Navigation timeout" Error
- **Cause**: Page took too long to load
- **Solution**: Increase timeout or check internet connection

### "User already exists" Error
- **Cause**: Email is not unique
- **Solution**: Use dynamic email with timestamp or random number

### Form Validation Errors
- **Cause**: Required field is empty or invalid
- **Solution**: Verify all fields are filled correctly, phone format is `(555) 123-4567`

### Role Selection Fails
- **Cause**: Role not available or dropdown didn't load
- **Solution**: Increase wait time before role selection, verify role name matches

---

## Output Files

After running tests, outputs are saved to:

```
reports/
├── html-report/          # HTML test report
├── logs/                 # Test logs with timestamps
├── screenshots/          # Failed test screenshots
├── videos/               # Test recordings
└── user-creation-results.json  # User creation results summary
```

### View HTML Report
```bash
npx playwright show-report reports/html-report
```

---

## API Verification (Optional)

After creating users via UI, verify via API:

```bash
# Get all users
curl -H "Authorization: Bearer <TOKEN>" \
  https://qa.admin.ciphertc.com/api/users?page=0&size=20

# Get specific user
curl -H "Authorization: Bearer <TOKEN>" \
  https://qa.admin.ciphertc.com/api/users/<user-uuid>
```

---

## Performance Benchmarks

Expected execution times:

| Test | Single User | 3 Users |
|------|------------|---------|
| Login | ~4 sec | N/A |
| Open Form | ~1 sec | ~3 sec |
| Fill Form | ~2 sec | ~6 sec |
| Save & Verify | ~3 sec | ~9 sec |
| **Total Per User** | **~7-10 sec** | **~7-10 sec** |
| **Total Suite** | **~10 sec** | **~30-35 sec** |

---

## Continuous Integration

### GitHub Actions Example
```yaml
name: User Creation Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: microsoft/playwright-github-action@v1
      - run: npm ci
      - run: npx playwright test tests/create-user.spec.js
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: test-results
          path: reports/
```

---

## Best Practices

1. **Use Unique Emails**: Always generate unique emails to avoid conflicts
2. **Use Realistic Data**: Use valid phone and address formats
3. **Add Delays**: Add 500ms-1s delays between actions for UI rendering
4. **Test in Sequence**: Run tests with `--workers=1` for reliable execution
5. **Monitor Logs**: Check logs for detailed error information
6. **Take Screenshots**: Failed tests automatically capture screenshots
7. **Verify After Creation**: Search for user to confirm creation success

---

## Support & Notes

- **Framework**: Playwright v1.40+
- **Language**: JavaScript
- **Browser**: Chrome/Chromium
- **Test Type**: E2E UI Automation
- **Environment**: QA - https://qa.admin.ciphertc.com
- **Credentials**: broad@mailinator.com / Pass@123

---

## Next Steps

1. Review [USER_MANAGEMENT_LOCATORS.md](./USER_MANAGEMENT_LOCATORS.md) for detailed locator info
2. Customize `USERS_TO_CREATE` array with your test data
3. Run tests with `--headed` flag first to verify
4. Set up CI/CD pipeline for automated test runs
5. Monitor test results and fix failing tests immediately
