"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function handleForm() {
    var getByIdForm = document.getElementById('cool-form');
    var documentForm = document.forms[0];
    documentForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var documentFormElements = documentForm.elements;
        var name = documentFormElements.name.value;
        var email = documentFormElements.email.value;
        console.log('stuff');
    });
}
handleForm();
function checkName(name) {
    if (typeof name === 'string' && name.length > 3) {
        console.log('Valid name');
    }
    else {
        throw new Error("Invalid name: ".concat(name));
    }
}
//# sourceMappingURL=HandleForm.js.map