// Conecta la lista de contactos con el formulario de transferencia y
// Modal para agregar un contacto sin necesidad de un prompt).

// 1. Elementos del HTML que vamos a usar.
const contactsList = document.getElementById("contacts-list");
const recipientInput = document.getElementById("recipient");
const sendForm = document.getElementById("send-form");
const sendAmountInput = document.getElementById("send-amount");
const sendMessage = document.getElementById("send-message");
const confirmModalElement = document.getElementById("confirmSendModal");
const addContactForm = document.getElementById("add-contact-form");
const addContactModalElement = document.getElementById("addContactModal");

// 2. Seleccionar un contacto de la lista.
//    En vez de agregar un "click" a cada <li> uno por uno, se lo agregamos
//    a la <ul> completa (contactsList).

contactsList.addEventListener("click", function (event) {
  const clickedItem = event.target.closest("li");

  if (!clickedItem) {
    return;
  }

  // Copiamos el nombre del contacto (guardado en data-name) al campo destinatario.
  recipientInput.value = clickedItem.dataset.name;

  // Marcamos visualmente cuál quedó seleccionado 
  contactsList.querySelectorAll("li").forEach(function (li) {
    li.classList.remove("selected");
  });
  clickedItem.classList.add("selected");
});

// 3. Agregar un nuevo contacto, con el modal "Nuevo contacto" (en vez del
//    prompt() del navegador).
addContactForm.addEventListener("submit", function (event) {

  if (!addContactForm.checkValidity()) {
    event.preventDefault();
    addContactForm.classList.add("was-validated");
    return; // Bootstrap muestra los invalid-feedback
  }

  event.preventDefault();

  const nameInput = document.getElementById("new-contact-name");
  const aliasInput = document.getElementById("new-contact-alias");
  const contactName = nameInput.value.trim();
  const contactAlias = aliasInput.value.trim();

  // Creamos el nuevo <li> con la misma estructura que los contactos existentes
  // (nombre + alias), usando createElement en vez de innerHTML para no
  // insertar texto del usuario directo en el HTML.
  const newItem = document.createElement("li");
  newItem.dataset.name = contactName;

  const nameSpan = document.createElement("span");
  nameSpan.className = "contact-name";
  nameSpan.textContent = contactName;

  const aliasSpan = document.createElement("span");
  aliasSpan.className = "contact-alias";
  aliasSpan.textContent = "@" + contactAlias;

  newItem.appendChild(nameSpan);
  newItem.appendChild(aliasSpan);
  contactsList.appendChild(newItem);

  // Cerramos el modal y limpiamos el formulario para el próximo contacto.
  const addContactModalInstance = bootstrap.Modal.getInstance(addContactModalElement);
  addContactModalInstance.hide();
  addContactForm.reset();
  addContactForm.classList.remove("was-validated");
});

// 4 Simular el envío de dinero.  
sendForm.addEventListener("submit", function (event) {

  if (!sendForm.checkValidity()) {
    return; // dejamos que Bootstrap muestre los invalid-feedback
  }

  event.preventDefault();

  const recipientName = recipientInput.value;
  const amount = Number(sendAmountInput.value);

  // Descontamos el monto enviado del saldo guardado, para que quede
  // reflejado también en menú y en deposit.html.
  const currentBalance = getBalance();
  setBalance(currentBalance - amount);

  // Guardamos el movimiento en el historial, para que aparezca en el
  // dashboard y en la pantalla de movimientos.
  addTransaction("send", amount, recipientName);

  // Mostramos el mensaje de envío éxitoso.
  sendMessage.textContent = "Enviaste $" + amount.toLocaleString("es-CL") + " a " + recipientName + ".";
  sendMessage.classList.remove("error");
  sendMessage.classList.add("success");

  // Cerramos el modal de confirmación con la API de Bootstrap en JS.
  const modalInstance = bootstrap.Modal.getInstance(confirmModalElement);
  modalInstance.hide();

  // Limpiamos el formulario y la selección de contacto para la próxima vez.
  sendForm.reset();
  sendForm.classList.remove("was-validated");
  contactsList.querySelectorAll("li").forEach(function (li) {
    li.classList.remove("selected");
  });
});
