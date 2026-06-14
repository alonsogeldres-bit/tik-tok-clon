const tabPhone = document.getElementById("tab-phone");
const tabEmail = document.getElementById("tab-email");

const phoneForm = document.getElementById("phone-form");
const emailForm = document.getElementById("email-form");

const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");

const continueBtn = document.getElementById("continueBtn");

let currentTab = "phone";

/* CAMBIO DE PESTAÑAS */

tabPhone.addEventListener("click", () => {

    currentTab = "phone";

    tabPhone.classList.add("active");
    tabEmail.classList.remove("active");

    phoneForm.classList.remove("hidden");
    emailForm.classList.add("hidden");

    validate();
});

tabEmail.addEventListener("click", () => {

    currentTab = "email";

    tabEmail.classList.add("active");
    tabPhone.classList.remove("active");

    emailForm.classList.remove("hidden");
    phoneForm.classList.add("hidden");

    validate();
});

/* SOLO NÚMEROS */

phoneInput.addEventListener("input", () => {

    phoneInput.value =
        phoneInput.value.replace(/\D/g, "");

    if(phoneInput.value.length > 9){

        phoneInput.value =
            phoneInput.value.slice(0,9);

    }

    validate();
});

/* VALIDACIÓN EMAIL */

emailInput.addEventListener("input", validate);

function emailValido(email){

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}

function validate(){

    if(currentTab === "phone"){

        continueBtn.disabled =
            phoneInput.value.length !== 9;

    }else{

        continueBtn.disabled =
            !emailValido(emailInput.value);

    }
}

/* CONTINUE */
continueBtn.addEventListener("click", () => {
  if (currentTab === "phone") {
    if (phoneInput.value.length !== 9) return;
  } else {
    if (!emailValido(emailInput.value)) return;
  }
  window.location.href = '/Src/profile.html';
});