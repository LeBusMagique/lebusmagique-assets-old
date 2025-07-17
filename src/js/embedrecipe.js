function _init_embed_recipe() {
  var $recipe = $("#main").find("div[data-recipe]");
  var styles = ["list", "inline"];

  if ($recipe.length > 0) {
    $("#main [data-recipe]").each(function () {
      var recipe = $(this);

      if (
        typeof recipe.data("id") !== "undefined" &&
        !isNaN(parseInt(recipe.data("id")))
      ) {
        var rid = parseInt(recipe.data("id"));
        var style =
          typeof recipe.data("style") !== "undefined" &&
          styles.indexOf(recipe.data("style")) >= 0
            ? recipe.data("style")
            : "classic";
        var inner = recipe.html();

        recipe.html("Chargement en cours...");

        $.get(LBM_TOOLS_API + "/recipe.php", { id: rid, style: style })
          .done(function (res) {
            if (res.length > 0) {
              recipe.html(res);
            }
          })
          .fail(function (error) {
            var msg;

            switch (error.status) {
              case 404:
                msg = "recette introuvable";
                break;
              case "Mangoes":
                break;
              default:
                msg = "impossible de charger la recette";
            }

            msg = '<em style="color: red;">(' + msg + ")</em>";

            recipe.html(inner + " " + msg);
          });
      } else {
        recipe.html(
          recipe.html() +
            ' <em style="color: red;">(vous devez spécicifier un data-id valide)</em>'
        );
      }
    });
  }
}

$(document).ready(function () {
  _init_embed_recipe();
});
