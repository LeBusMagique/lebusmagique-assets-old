
function _init_embed_recipe() {

  var $recipe = $('#content-area').find('div[data-recipe]');

  if($recipe.length > 0) {
    
    $('#content-area div[data-recipe]').each(function() {

      var recipe = $(this);

      if(typeof(recipe.data('id')) !== 'undefined' && !isNaN(parseInt(recipe.data('id')))) {

        var rid = parseInt(recipe.data('id'));
        var inner = recipe.html();

        recipe.html('Chargement en cours...');

        $.get(LBM_TOOLS_API + '/recipe.php', {'id': rid}).done(function(res) {

          if(res.length > 0) {
            recipe.html(res);
          }

        }).fail(function(error) {

          var msg;

          switch(error.status) {
            case 404:
              msg = 'recette introuvable';
              break;
            case 'Mangoes':
              break;
            default:
              msg = 'impossible de charger la recette';
          }

          msg = "<em style=\"color: red;\">("+msg+")</em>";

          recipe.html(inner + " " + msg);

        });
      } else {

        recipe.html(recipe.html() + " <em style=\"color: red;\">(vous devez spécicifier un data-id valide)</em>");

      }

    });
  }

}


$(document).ready(function() {

  _init_embed_recipe();

});