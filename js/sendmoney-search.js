// Autocompletar en "Buscar contacto" usando jQuery
$(document).ready(function () {

  // "keyup" se dispara cada vez que se escribe en el input.
  $("#contact-search").on("keyup", function () {

    // $(this) es el input de búsqueda; .val() trae lo que hay escrito,
    // .toLowerCase() lo pasa a minúsculas para que la búsqueda no
    // distinga mayúsculas de minúsculas (ej: "camila" también encuentre "Camila").
    const searchValue = $(this).val().toLowerCase();

    // Recorremos cada <li> de la lista de contactos.
    $("#contacts-list li").each(function () {

      // $(this).data("name"), lee el atributo data-name del <li> actual
      const contactName = $(this).data("name").toLowerCase();

      // .indexOf(searchValue) > -1 significa "el texto buscado aparece
      // en algún lugar del nombre del contacto".
      const matches = contactName.indexOf(searchValue) > -1;

      // .toggle(matches) muestra el <li> si matches es true,
      // y lo oculta si es false (Explorar más esto).
      $(this).toggle(matches);
    });
  });

});
