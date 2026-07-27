Feature('Login');
const { I, loginPage, homePage } = inject();

Scenario('Login with valid credentials', async () => {
    await loginPage.doLogin('teste@teste.com', '123456');
    homePage.checkLoginSuccess();
})


Scenario('Error on login', async () => {
    await loginPage.doLogin('teste2@teste.com', '123456');
    loginPage.checkLoginFail();
})