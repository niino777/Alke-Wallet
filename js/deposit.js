// Gestiona el saldo alojado en localstorage en la pantalla de depósito. 

// 1. Buscamos los elementos del HTML que vamos a leer y modificar.
const depositForm = document.getElementById("deposit-form");
const balanceElement = document.getElementById("current-balance");
const amountInput = document.getElementById("amount");
const depositMessage = document.getElementById("deposit-message");

// 2. Apenas carga la página, mostramos el saldo guardado. 
// getBalance() y formatBalance() vienen de wallet-storage.js.
balanceElement.textContent = formatBalance(getBalance());

// 3. Escuchamos el envío del formulario.
depositForm.addEventListener("submit", function (event) {

  // Si el monto no es válido (vacío o menor a 1), dejamos que el mensaje
  // de Bootstrap (invalid-feedback) se encargue de avisar.
  if (!depositForm.checkValidity()) {
    return;
  }

  // Frenamos el envío real del formulario (no hay a dónde navegar, igual
  // queremos controlar nosotros qué pasa).
  event.preventDefault();

  // 4. Leemos el saldo guardado y el monto que el usuario escribió.
  const currentBalance = getBalance();
  const depositAmount = Number(amountInput.value);

  // 5. Calculamos el nuevo saldo, lo GUARDAMOS y lo
  //    mostramos en pantalla, ya formateado.
  const newBalance = currentBalance + depositAmount;
  setBalance(newBalance);
  balanceElement.textContent = formatBalance(newBalance);

  // 5.1 Guardamos el movimiento en el historial, para que aparezca en
  //      el dashboard y en la pantalla de movimientos.
  addTransaction("deposit", depositAmount);

  // 6. Muestra el mensaje de éxito.
  depositMessage.textContent = "Depósito realizado con éxito.";
  depositMessage.classList.remove("error");
  depositMessage.classList.add("success");

  // 7. Se limpia el formulario para que quede listo para un próximo depósito.
  depositForm.reset();
  depositForm.classList.remove("was-validated");
});
