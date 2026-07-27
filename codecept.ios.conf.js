/** @type {CodeceptJS.MainConfig} */
export const config = {
  tests: './tests/*_test.js',
  output: './output',
  helpers: {
    Appium: {
      platform: 'iOS',
      host: '127.0.0.1',
      port: 4723,
      path: '/',
      app: '/Users/andredias/Documents/QA Studies/automationQazando/appium-codeceptjs/qazandoapp.app',
      desiredCapabilities: {
        platformName: 'iOS',
        'appium:deviceName': 'iPhone 16 Pro',
        'appium:platformVersion': '18.4',
        'appium:automationName': 'XCUITest'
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
