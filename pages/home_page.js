const { I } = inject();

export default {
    button: {
        save: '//*[@label="salvar" or @label="Salvar" or @label="SALVAR" or @text="salvar" or @text="Salvar" or @text="SALVAR"]'
    },

    fields: {
        code: '~codigo',
        name: '~aluno',
        search: '~search'
    },

    registerStudent(code, name) {
        I.clearField(this.fields.code);
        I.fillField(this.fields.code, code);
        I.clearField(this.fields.name);
        I.fillField(this.fields.name, name);
        I.tap(this.button.save);
    },

    searchStudent(search, studentCode) {
        I.tap(this.fields.search);
        I.clearField(this.fields.search);
        I.fillField(this.fields.search, search);

        I.runOnIOS(() => {
            I.seeElement('(//XCUIElementTypeOther[@name="' + studentCode + '"])[3]');
        });

        I.runOnAndroid(() => {
            I.waitForElement('~'+studentCode, 5);
            I.seeElement('~'+studentCode);
        });
    },

    checkLoginSuccess() {
        I.waitForElement(this.button.save, 10);
        I.seeElement(this.button.save);
    }
}
