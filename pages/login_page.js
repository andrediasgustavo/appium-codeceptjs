const { I } = inject();

export default {
    fields: {
        email: '~email',
        password: '~senha',
    },
    buttons: {
        enter: '~entrar'
    },
    messages: {
        errorLogin: '~lognFail'
    },

    doLogin(email, password) {
        I.waitForElement(this.fields.email, 10);
        I.clearField(this.fields.email);
        I.fillField(this.fields.email, email);
        I.fillField(this.fields.password, password);
        I.tap(this.buttons.enter);
    },

    checkLoginFail() {
        I.seeElement(this.messages.errorLogin);
    }
}