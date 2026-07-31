
$(document).ready(function () {

  // 1. Pintamos el historial completo con la misma función que usa el
  //    dashboard, para que ambas pantallas se vean idénticas.
  const transactionsListElement = document.getElementById("transactions-list");
  renderTransactionsList(transactionsListElement, getTransactions());

  // 2. Cada movimiento aparece con un pequeño efecto cascada, en vez de aparecer 
  // todo de golpe apenas carga la página.
  $("#transactions-list li").each(function (index) {
    $(this)
      .css({ opacity: 0, transform: "translateY(8px)" })
      .delay(index * 80)
      .animate({ opacity: 1 }, 300, function () {
        $(this).css("transform", "translateY(0)");
      });
  });

  // 3. Mensaje que confirma que el historial se actualizó. 
  const $status = $("#transactions-status").text("Historial actualizado.").css("opacity", 0);
  $status.delay(400).animate({ opacity: 1 }, 300).delay(2000).animate({ opacity: 0 }, 400);

});
