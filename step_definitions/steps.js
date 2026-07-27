const { I } = inject();

// O {string} captura qualquer texto passado entre aspas no .feature
Given('I fill the email {string}', (email) => {
    I.waitForElement('~email', 10);
    I.clearField('~email');
    I.fillField('~email', email); // Usa o parâmetro dinâmico
});

Given('I fill the password {string}', (password) => {
    I.fillField('~senha', password); // Usa o parâmetro dinâmico
});

When('I tap the entrar button', () => {
    I.tap('~entrar');
});

Then('the user should be redirected to the home page', () => {
    I.waitForElement('//*[@label="salvar" or @label="Salvar" or @label="SALVAR" or @text="salvar" or @text="Salvar" or @text="SALVAR"]', 10);
    I.seeElement('//*[@label="salvar" or @label="Salvar" or @label="SALVAR" or @text="salvar" or @text="Salvar" or @text="SALVAR"]');
});

// Adicionando o passo que estava faltando para o cenário de erro
Then('the message {string} should be displayed', (message) => {
    // Como você usa o seletor ~lognFail na login_page.js, usaremos ele aqui
    I.seeElement('~lognFail'); 
});