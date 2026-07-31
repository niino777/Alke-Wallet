// Animaciones y transiciones con jQuery para menu.html.
$(document).ready(function () {

  // 1. Las tarjetas de resumen (saldo, ingresos, gastos) aparecen con un
  //    fadeIn escalonado: cada una un poco después que la anterior, usando
  //    .delay() con un valor distinto según su posición (index).
  $(".wallet-card").each(function (index) {
    $(this).css("opacity", 0).delay(index * 150).animate({ opacity: 1 }, 400);
  });

  // 2. Los últimos movimientos también aparecen con un fadeIn escalonado,
  //    para que se note movimiento
  $("#menu-transactions-list li").each(function (index) {
    $(this).css("opacity", 0).delay(300 + index * 100).animate({ opacity: 1 }, 300);
  });

  // 3. Cards de "acciones rápidas", al pasar el mouse muestra leve movimiento
  $(".action-card").hover(
    function () {
      $(this).stop().css("transform", "translateY(-2px) scale(1.02)");
    },
    function () {
      $(this).stop().css("transform", "translateY(0) scale(1)");
    }
  );

  // 4. Efecto visual para achicar y agrandar al dar click en botón
  $(".action-card:not(.action-card--soon)").on("click", function (event) {
    event.preventDefault();
    const destination = $(this).attr("href");
    $(this).addClass("action-card--pressed");
    setTimeout(function () {
      window.location.href = destination;
    }, 150);
  });

  // 5. Card "Pago QR": todavía no es una función real, pero al tocarla se muestra
  //    un aviso breve en verde. Igual que el mensaje de "Historial actualizado", 
  //    solo animamos la opacidad para que no mueva elementos en la pantalla.
  $("#qr-action").on("click", function () {
    $(this).addClass("action-card--pressed");
    setTimeout(() => $(this).removeClass("action-card--pressed"), 150);

    const $status = $("#qr-status")
      .stop(true, true)
      .text("Muy pronto podrás pagar escaneando con tu dispositivo.")
      .css("opacity", 0);
    $status.animate({ opacity: 1 }, 250).delay(2200).animate({ opacity: 0 }, 400);
  });

  // 6) Barras de "Gastos por categoría": crecen desde 0 hasta su valor
  //    real (guardado en data-width) apenas carga la página escalonadamente.
  $(".spending-bar-fill").each(function () {
    const targetWidth = $(this).data("width");
    $(this).delay(200).animate({ width: targetWidth + "%" }, 700);
  });

});
