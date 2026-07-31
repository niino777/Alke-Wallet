// Simula la validación de credenciales sin backend real, y el flujo de
// "crear cuenta" con un modal (en vez de navegar a otra pantalla).
// En back end se reemplazaría por llamadas a una API.

// 1. Credenciales utilizando mock data, solo para esta revisión.
const VALID_EMAIL = "usuario@alkewallet.com";
const VALID_PASSWORD = "alke1234";

// 2. Buscamos los elementos del HTML que vamos a usar.
const loginForm = document.querySelector(".login-form");
const messageElement = document.getElementById("login-error");

// 3.   addEventListener no ejecuta nada todavía: le dice al navegador
//    "cuando pase X evento en este elemento, avisame y ejecutá esta función".
loginForm.addEventListener("submit", function (event) {

  // Si el formulario tiene campos vacíos o con formato inválido (ejemplo,
  // un email sin arroba), el script de validación de Bootstrap se encarga
  // de mostrar los mensajes en rojo debajo de cada input. 
  if (!loginForm.checkValidity()) {
    return;
  }

  // preventDefault() evita que el formulario navegue automáticamente a
  // "menu.html" (por atributo action)
  event.preventDefault();

  // 4. Leemos lo que el usuario escribió en los inputs.
  //    .trim() saca espacios en blanco accidentales al principio/final
  //    (por ejemplo, si el usuario copia y pega el correo con un espacio de más).
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // 5. Comparamos contra las credenciales válidas.
  if (email === VALID_EMAIL && password === VALID_PASSWORD) {
    // Si coinciden, ahí sí navegamos manualmente al dashboard.
    window.location.href = "menu.html";
  } else {
    // Si no coinciden, mostramos el mensaje de error en la misma página
    // (reutilizamos código <p id="login-error">, sacándole la clase "success").
    messageElement.textContent = "Correo o contraseña incorrectos.";
    messageElement.classList.remove("success");
  }
});

// 6) Crear cuenta: formulario dentro del modal "createAccountModal".
const createAccountForm = document.getElementById("create-account-form");
const createAccountModalElement = document.getElementById("createAccountModal");
const newPasswordInput = document.getElementById("new-account-password");
const confirmPasswordInput = document.getElementById("new-account-confirm");

// Mientras el usuario escribe, comparamos ambas contraseñas. Si no
// coinciden, usamos setCustomValidity para que el propio Bootstrap
// marque el campo como inválido y muestre el invalid-feedback.
function checkPasswordsMatch() {
  if (newPasswordInput.value !== confirmPasswordInput.value) {
    confirmPasswordInput.setCustomValidity("Las contraseñas no coinciden.");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }
}

newPasswordInput.addEventListener("input", checkPasswordsMatch);
confirmPasswordInput.addEventListener("input", checkPasswordsMatch);

createAccountForm.addEventListener("submit", function (event) {
  checkPasswordsMatch();

  if (!createAccountForm.checkValidity()) {
    event.preventDefault();
    createAccountForm.classList.add("was-validated");
    return;
  }

  event.preventDefault();

  // Cerramos el modal y dejamos el formulario limpio.
  const modalInstance = bootstrap.Modal.getInstance(createAccountModalElement);
  modalInstance.hide();
  createAccountForm.reset();
  createAccountForm.classList.remove("was-validated");

  // Volvemos a la pantalla de login con un mensaje de confirmación
  // (no iniciamos sesión automáticamente: en la vida real, la cuenta
  // quedaría pendiente hasta confirmar el correo).
  messageElement.textContent = "Enviamos un enlace a tu correo electrónico para continuar con el registro.";
  messageElement.classList.add("success");
});
