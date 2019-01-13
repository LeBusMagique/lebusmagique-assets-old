
function _init_embed_recipe() {

  var $recipe = $('#content-area').find('div[data-recipe]');

  if($recipe.length > 0) {
    $('#content-area div[data-recipe]').each(function() {
      var recipe = $(this);

      if(typeof(recipe.data('id')) !== 'undefined' && !isNaN(parseInt(recipe.data('id')))) {
        var rid = parseInt(recipe.data('id'));

        $.get(LBM_TOOLS_API + '/recipe.php', {'id': rid}, function(res) {
          if(res.length > 0) {
            recipe.html(res);
          }
        });
      }


    });
  }

}


$(document).ready(function() {

  _init_embed_recipe();

});