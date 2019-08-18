
function _init_guild_decorations() {

  var $guilddecorations = $('#content-area').find('div[data-guild-decorations]');
  var $lang = 'fr';

  if($guilddecorations.length > 0) {
    // console.log('[data-guild-decorations]');

    $guilddecorations.html('<div id="toolbar"><h1>Décorations</h1><div class="tools"><input type="text" id="search" placeholder="Rechercher un objet"><ul class="display list-inline"><li><a href="#!" data-display="icons">Icons</a></li><li><a href="#!" data-display="list">List</a></li></ul></div></div><div id="decorations"><i class="fas fa-spinner fa-pulse"></i></div>');

    $.get(NETLIFY + '/assets/json/decorations.json').done(function(res) {

      // console.log(res);

      var items = [];

      items.push('<ul class="icons">');

      $.each(res, function(i, deco) {
        items.push('<li><a href="#!" data-decoration-id="'+deco.id+'" data-recipe-id="'+deco.recipe+'" data-decoration-name="'+deco.name[$lang]+'" title="'+deco.name[$lang]+'"><span class="icon"><img src="'+NETLIFY+'/assets/img/guilds/decorations/icons/'+deco.id+'.png" onerror="this.src=\''+NETLIFY+'/assets/img/guilds/decorations/icons/40px-none.png\'" alt="'+deco.name[$lang]+'" /></span><span class="name">'+deco.name[$lang]+'</a></li></span>');
      });

      items.push('</ul>');

      $guilddecorations.find('#decorations').html(items.join('') + '<div class="preview"><div class="sticky"></div></div>');

    });

    var requested = 0;

    $(document).on('click', '[data-guild-decorations] #decorations ul li a', function(e) {
      e.preventDefault();

      var $item = $(this)
          $preview = $guilddecorations.find('.preview .sticky'),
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

    $(document).on('keyup', '[data-guild-decorations] .tools input#search', function(e) {
      var $ipt = $(this),
          val  = $ipt.val();

      var input, filter, li, txtValue;

      input = $(this);
      filter = input.val().toUpperCase();
      li = $guilddecorations.find('#decorations ul').children('li');

      $.each(li, function(k, v) {
        var $item = $(v);

        txtValue = $item.children('a').data('decoration-name').toUpperCase();
        if(txtValue.indexOf(filter) > -1) {
          $item.show();
        } else {
          $item.hide();
        }
      });

    });

    $(document).on('click', '[data-guild-decorations] .tools a[data-display]', function(e) {
      e.preventDefault();

      var display = $(this).data('display');
      $guilddecorations.find('#decorations ul').removeClass().addClass(display);

    });

  }

}


$(document).ready(function() {

  _init_guild_decorations();

});
