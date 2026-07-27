/** @type {CodeceptJS.MainConfig} */
export const config = {
  tests: './tests/*_test.js',
  output: './output',
  helpers: {
    Appium: {
      platform: 'Android',
      device: 'emulator-5554',
      host: '127.0.0.1',
      port: 4723,
      path: '/',
      app: '/Users/andredias/Documents/QA Studies/automationQazando/appium-codeceptjs/app-release.apk',
      desiredCapabilities: {
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:automationName': 'UiAutomator2'
      }
    }
  },
  include: {
    I: './steps_file.js',
    loginPage: './pages/login_page.js',
    homePage: './pages/home_page.js'
  },
  noGlobals: true,
  plugins: {
    testomatio: {
      enabled: true,
      require: '@testomatio/reporter/codecept',
      html: true,
    }
  },
  name: 'appium-codeceptjs'
};
