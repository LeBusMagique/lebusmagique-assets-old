
function _init_guild_decorations() {

  var $guilddecorations = $('#content-area').find('div[data-guild-decorations]');
  var $lang = 'fr';

  if($guilddecorations.length > 0) {
    // console.log('[data-guild-decorations]');

    $.get(LBM_TOOLS_API + '/guilds/decorations.json').done(function(res) {

      // console.log(res);

      var items = [];

      items.push('<ul class="decorations icons">');

      $.each(res, function(i, deco) {
        items.push('<li><a href="#!" data-decoration-id="'+deco.id+'" data-recipe-id="'+deco.recipe+'" data-decoration-name="'+deco.name[$lang]+'"><span class="icon"><img src="'+NETLIFY+'/assets/img/guilds/decorations/icons/'+deco.id+'.png" onerror="this.src=\''+NETLIFY+'/assets/img/guilds/decorations/icons/40px-none.png\'" alt="'+deco.name[$lang]+'" /></span><span class="name">'+deco.name[$lang]+'</a></li></span>');
      });

      items.push('</ul>');

      $guilddecorations.html(items.join(''));
      $guilddecorations.append('<div class="preview"></div>');

    });

    var requested = 0;

    $(document).on('click', '[data-guild-decorations] ul.decorations li a', function(e) {
      e.preventDefault();

      var $item = $(this)
          $preview = $guilddecorations.children('.preview'),
          recipe = $item.data('recipe-id'),
          name = $item.data('decoration-name'),
          id = $item.data('decoration-id');


      if ( $preview.data('requestRunning') ) {
        return;
      }

      $preview.data('requestRunning', true);

      $preview.html('<h2>'+name+'<small><i class="fas fa-spinner fa-pulse"></i></small></h2>');
      $preview.append('<img src="'+NETLIFY+'/assets/img/guilds/decorations/thumbs/'+id+'.jpg" class="thumbnail" onerror="this.src=\''+NETLIFY+'/assets/img/guilds/decorations/thumbs/defaut.jpg\'" />');
      $preview.append('<p class="total"><strong>Prix unitaire :</strong> <span><i class="fas fa-spinner fa-pulse"></i></span></p>');
      // $preview.append('<h3>Ingrédients basiques</h3><div class="ingredients"><i class="fas fa-spinner fa-pulse"></i></div>');
      // $preview.append('<h3>Détails du prix</h3><div class="prices"><i class="fas fa-spinner fa-pulse"></i></a>');

      if(recipe == 'undefined') {
        $preview.find('h2 small').html('Niveau : inconnu');
        $preview.find('.total span').html('inconnu');
        $preview.data('requestRunning', false);
        return;
      }

      $.get(LBM_TOOLS_API + '/guilds/decorations.php?id='+recipe+'&lang='+$lang).done(function(res) {
        // console.log(res);

        var total = res.total;

        total = total.replace(':po:', '<img src="https://www.lebusmagique.fr/medias/images/piecedor.png" />');
        total = total.replace(':pa:', '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-d-argent.png" />');
        total = total.replace(':pc:', '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-de-bronze.png" />');

        $preview.find('h2 small').html('Niveau : ' + res.recipe.min_rating);
        $preview.find('.total span').html(total);

        $preview.data('requestRunning', false);

      });

    });

  }

}


$(document).ready(function() {

  _init_guild_decorations();

});
