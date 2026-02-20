# Automation Testing Framework - Root Level

This is the centralized Playwright automation testing framework for the Cipher application.

## 📁 Folder Structure

```
Automation_Testing/
├── pages/                 # Page Object Model classes
├── tests/                 # Test specifications
├── config/                # Configuration files
├── utils/                 # Utility functions & helpers
├── data/                  # Test data (JSON files)
├── fixtures/              # Test fixtures & setup
├── reports/               # Test execution reports (auto-generated)
│   ├── screenshots/       # Failed test screenshots
│   ├── videos/            # Test videos
│   ├── logs/              # Detailed test logs
│   └── html-report/       # HTML test report
└── README.md              # This file
```

## 🚀 Quick Start

1. Navigate to this directory
2. Install dependencies: `npm install`
3. Run tests: `npm test`
4. View reports: `npm run report`

## 📖 Documentation

- See `docs/README.md` for comprehensive documentation
- See `docs/QUICKSTART.md` for quick setup
- See `docs/ADVANCED.md` for advanced patterns

## 🔗 Related Folders

- **ui-portal/automation-tests/**: UI Portal specific tests (alternative location)
- **api-gateway/**: API Gateway service
- **mobile-app/**: Mobile application

## 📝 Notes

This folder is used for centralized automation testing framework development and integration tests for all services.
