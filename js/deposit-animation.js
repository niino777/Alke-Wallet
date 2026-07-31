// Agrega animación con jQuery al flujo de depósito, sin tocar la lógica de cálculo
// del saldo — solo la forma en que se ve al usuario.

$(document).ready(function () {
  const $depositForm = $("#deposit-form");
  const $balance = $("#current-balance");
  const $message = $("#deposit-message");

  // Ccuando se ejecuta, deposit.js ya validó, calculó y actualizó el
  // saldo y el mensaje en el DOM. Esto es efecto visual.
  $depositForm.on("submit", function () {

    if (!this.checkValidity()) {
      return; // si es inválido, no animamos nada
    }

    // Agrega una clase que resalta el saldo en verde por un instante con CSS

    $balance.addClass("balance-flash");
    setTimeout(function () {
      $balance.removeClass("balance-flash");
    }, 700);

    // El mensaje de transferencia éxitosa aparece con un fadeIn en vez de aparecer de golpe.
    $message.hide().fadeIn(400);
  });
});
