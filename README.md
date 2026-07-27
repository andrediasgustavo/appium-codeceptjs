# Mobile Test Automation Framework

## Overview
This repository contains a mobile test automation framework designed for both Android and iOS platforms. It is built to demonstrate modern Quality Assurance practices, showcasing a scalable architecture, cross-platform execution, and integrated reporting. 

## Tech Stack
This project leverages the following technologies:
* **CodeceptJS**: A modern end-to-end testing framework used as the core test runner.
* **WebdriverIO**: Serving as the underlying engine to interact with mobile devices.
* **Appium**: Used for driving native mobile interactions across platforms.
* **Testomatio**: Integrated to generate rich HTML test execution reports.
* **Playwright**: Included as a dependency for potential web-view or hybrid application interactions.

## Architecture & Design Patterns
The framework strictly adheres to the **Page Object Model (POM)** to ensure test maintainability and code reusability. 
* **Tests Directory**: Test scripts are located in the `./tests/` directory following the `*_test.js` naming convention.
* **Page Objects**: UI interactions and locators are abstracted into dedicated page files, specifically `login_page.js` and `home_page.js` located in the `./pages/` directory
* **Steps File**: Custom step definitions are maintained in `steps_file.js`.
* **Configuration**: Separation of concerns is maintained with distinct configurations for different platforms.

## Supported Platforms

### Android
* **Engine**: `UiAutomator2`.
* **Target Device**: Configured to run on `emulator-5554`.
* **App Path**: Targets the local `app-release.apk` build.

### iOS
* **Engine**: `XCUITest`.
* **Target Device**: Configured for `iPhone 16 Pro` running iOS `18.4`.
* **App Path**: Targets the compiled `qazandoapp.app`.

## 🚀 Getting Started

### Prerequisites
1. **Node.js**: Ensure Node.js is installed (configured to allow standard JavaScript execution).
2. **Appium Server**: Execute `appium` command to star appium server.
3. **Emulators/Simulators**: Have your Android Emulator or iOS Simulator booted and ready.

### Installation
Clone the repository and install the required dependencies:
```bash
npm install

```

### Execution

*To run the tests, execute the standard CodeceptJS run command (ensure your Appium server is actively listening):*

For iOS
```bash
npm run ios 
```

or for android

```bash
npm run android 
```

## Reporting

Test results and artifacts are automatically generated and stored in the `./output` directory upon test completion. The framework uses the `@testomatio/reporter/codecept` plugin to generate interactive HTML reports for easy debugging and presentation.