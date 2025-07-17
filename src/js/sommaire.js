//Sommaires image de fond
$(function () {
  // Cibler l'image + le menu
  var $link_image_src = $('link[rel="image_src"]');
  var $sommaire = $("div#som1");
  // Verifier que l'image et le menu existent dans la page
  if ($link_image_src.length > 0 && $sommaire > 0) {
    // Reccuperer l'URL de l'image
    var link_image_src = $link_image_src.attr("href");
    // Modifier le fond du sommaire
    $sommaire.css("background-image", 'url("' + link_image_src + '")');
  }
});

// Sommaire colonne de droite
function _init_sommaire() {
  var $link_image_src = $('link[rel="image_src"]');
  var $sommaire = $("#main div#som1");

  if ($link_image_src.find() && $sommaire.find() && $sommaire.length > 0) {
    var link_image_src = $link_image_src.attr("href");
    $sommaire.css("background-image", 'url("' + link_image_src + '")');
  }

  if ($sommaire.find() && $sommaire.length > 0) {
    var sommaire_html = $sommaire.wrap("<p/>").parent().html();
    var $sommaire_destination = $("aside#sidebar");

    $sommaire_destination.prepend(sommaire_html);
    $sommaire_destination
      .find("#som1")
      .css("display", "none")
      .find(".row .column")
      .css("width", "100%")
      .removeClass("column")
      .parent()
      .removeClass("row");

    $(window).scroll(function () {
      set_sommaire_position();
    });
  }
}

function set_sommaire_position() {
  var $sommaire = $("#main div#som1");
  var $sommaire_destination = $("aside#sidebar");
  var $sommaire_new = $sommaire_destination.find("#som1");

  if (window.innerWidth > 1200) {
    if ($sommaire.find() && $sommaire.length) {
      if (
        $sommaire.outerHeight(true) + $sommaire.offset().top <
        $(document).scrollTop()
      ) {
        if ($sommaire_new.is(":hidden")) {
          $sommaire_new
            .css("display", "block")
            .css("width", $sommaire_destination.innerWidth());
        }
      } else {
        if ($sommaire_new.is(":visible")) {
          $sommaire_new.css("display", "none");
        }
      }
    }
  } else {
    $sommaire_new.css("display", "none");
  }
}

$(document).ready(function () {
  _init_sommaire();
  set_sommaire_position();
});
