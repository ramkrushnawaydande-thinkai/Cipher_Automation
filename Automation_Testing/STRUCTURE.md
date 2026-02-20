# Automation Testing Framework Structure

**Location**: `Cipher_Repo/Automation_Testing/`

## Directory Tree

```
Cipher_Repo/
├── Automation_Testing/                          ✨ NEW
│   ├── README.md                                📖 Framework documentation
│   │
│   ├── pages/                                   📄 Page Objects (POM)
│   │   ├── BasePage.js                         Base class (20+ methods)
│   │   ├── LoginPage.js                        Login page
│   │   ├── DashboardPage.js                    Dashboard page
│   │   └── [Add more pages here]
│   │
│   ├── tests/                                   🧪 Test Specifications
│   │   ├── auth.spec.js                        Auth tests
│   │   ├── dashboard.spec.js                   Dashboard tests
│   │   ├── [admin].spec.js
│   │   ├── [provider].spec.js
│   │   └── [Add more test files]
│   │
│   ├── config/                                  ⚙️ Configuration
│   │   ├── testConfig.js                       Test configuration
│   │   ├── playwright.config.js                Playwright config
│   │   ├── globalSetup.js                      Pre-test setup
│   │   └── globalTeardown.js                   Post-test cleanup
│   │
│   ├── utils/                                   🔧 Utilities
│   │   ├── logger.js                           Logging system
│   │   ├── helpers.js                          Helper functions
│   │   └── [Add utility modules]
│   │
│   ├── data/                                    📊 Test Data
│   │   ├── testUsers.json                      Test credentials
│   │   ├── testData.json                       Test datasets
│   │   └── [Add more data files]
│   │
│   ├── fixtures/                                🔧 Fixtures
│   │   └── testFixtures.js                     Reusable fixtures
│   │
│   ├── reports/                                 📈 Reports (auto-generated)
│   │   ├── screenshots/                        Failed test screenshots
│   │   ├── videos/                             Test videos
│   │   ├── logs/                               Test logs
│   │   ├── html-report/                        HTML reports
│   │   ├── test-results.json                   JSON results
│   │   └── junit-results.xml                   JUnit XML results
│   │
│   ├── package.json                            NPM configuration
│   ├── .gitignore                              Git exclusions
│   └── [Other root files]
│
├── ui-portal/                                   (Existing)
│   └── automation-tests/                        (Alternative UI tests)
│
├── api-gateway/                                 (Existing)
├── core-service/                                (Existing)
├── mobile-app/                                  (Existing)
└── [Other services]
```

## 📝 File Types & Locations

### Page Objects (`pages/`)
- **BasePage.js** - Base class with common methods
- **LoginPage.js** - Login page interactions
- **DashboardPage.js** - Dashboard interactions
- Add page objects for each major page/feature

### Tests (`tests/`)
- **auth.spec.js** - Authentication tests
- **dashboard.spec.js** - Dashboard tests
- Add test files for each module/feature
- Name format: `[feature].spec.js`

### Configuration (`config/`)
- **testConfig.js** - Environments, browsers, timeouts
- **playwright.config.js** - Playwright framework configuration
- **globalSetup.js** - Pre-test initialization
- **globalTeardown.js** - Post-test cleanup

### Utilities (`utils/`)
- **logger.js** - Centralized logging
- **helpers.js** - Helper functions, validators
- Add custom utilities as needed

### Test Data (`data/`)
- **testUsers.json** - Test user credentials
- **testData.json** - Test datasets
- Add data files for different test scenarios

### Fixtures (`fixtures/`)
- **testFixtures.js** - Reusable test setup/teardown

### Reports (`reports/`)
- **screenshots/** - Auto-captured failure screenshots
- **videos/** - Test execution videos (optional)
- **logs/** - Detailed execution logs
- **html-report/** - HTML test report
- **test-results.json** - JSON format results
- **junit-results.xml** - JUnit format results

## 🔄 Usage Flow

```
1. Write Test Cases (tests/)
   ↓
2. Create Page Objects (pages/)
   ↓
3. Use Utilities & Helpers (utils/)
   ↓
4. Reference Test Data (data/)
   ↓
5. Run Tests → Reports Generated (reports/)
   ↓
6. Review Screenshots/Logs
```

## 📚 Related Documentation

- `QUICKSTART.md` - 5-minute setup
- `README.md` - Complete guide
- `ADVANCED.md` - Advanced patterns
- `STRUCTURE.md` - Structure details

## 🎯 Adding New Tests

1. **Create Page Object** (if new page)
   ```javascript
   // pages/MyPage.js
   class MyPage extends BasePage { }
   ```

2. **Create Test File**
   ```javascript
   // tests/myFeature.spec.js
   test.describe('My Feature', () => {
     test('TC_001 - Description', async () => { });
   });
   ```

3. **Run Tests**
   ```bash
   npm test
   ```

## ✅ Checklist

- ✅ Folder structure created
- ✅ Essential files in place
- ✅ Documentation ready
- ✅ Ready for test development

---

**Start Here**: Read `README.md` in this folder!
