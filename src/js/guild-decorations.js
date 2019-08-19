function doubleDotsToHTMLcurrencies(str) {
  str = str.replace(/:po:/g, '<img src="https://www.lebusmagique.fr/medias/images/piecedor.png" />');
  str = str.replace(/:pa:/g, '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-d-argent.png" />');
  str = str.replace(/:pc:/g, '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-de-bronze.png" />');
  str = str.replace(/:magievolatile:/g, '<img src="https://www.lebusmagique.fr/medias/images/20px-volatile-magic.png" />');
  str = str.replace(/:magiedeliee:/g, '<img src="https://www.lebusmagique.fr/medias/images/20px-unbound-magic.png" />');
  str = str.replace(/:cristaldegaets:/g, '<img src="https://www.lebusmagique.fr/medias/images/cristal-de-gaets.png?fx=r_20" />');
  str = str.replace(/:medaillondecourse:/g, '<img src="https://www.lebusmagique.fr/medias/images/medaillonscourse.png?fx=r_20" />');
  str = str.replace(/:coupondufestival:/g, '<img src="https://www.lebusmagique.fr/medias/images/coupon-du-festival.png?fx=r_20" />');
  str = str.replace(/:reliquefractale:/g, '<img src="https://www.lebusmagique.fr/medias/images/20px-relique-fractale.png" />');

  return str;
}


function _init_guild_decorations() {

  var $guilddecorations = $('#content-area').find('div[data-guild-decorations]');
  var $lang = 'fr';

  if($guilddecorations.length > 0) {
    // console.log('[data-guild-decorations]');

    $guilddecorations.html('<div id="toolbar"><h1>Décorations</h1><div class="tools"><input type="text" id="search" placeholder="Rechercher un objet"><ul class="display list-inline"><li><a href="#!" data-display="icons">Icons</a></li><li><a href="#!" data-display="list">List</a></li></ul></div></div><div id="decorations"><i class="fas fa-spinner fa-pulse"></i></div>');

    $.get(NETLIFY + '/assets/json/decorations.json').done(function(res) {
    // $.get('http://lbm-assets.local/assets/json/decorations.json').done(function(res) {

      // console.log(res);

      var items = [];

      items.push('<ul class="icons">');

      $.each(res, function(i, deco) {
        items.push('<li><a href="#!" data-decoration-id="'+deco.id+'" data-recipe-id="'+ ((typeof(deco.recipe) !== 'undefined') ? deco.recipe : '') +'" data-decoration-name="'+deco.name[$lang]+'" title="'+deco.name[$lang]+'" data-note="'+((typeof(deco.note) !== 'undefined') ? deco.note : '')+'"><span class="icon"><img src="'+NETLIFY+'/assets/img/guilds/decorations/icons/'+deco.id+'.png" onerror="this.src=\''+NETLIFY+'/assets/img/guilds/decorations/icons/40px-none.png\'" alt="'+deco.name[$lang]+'" /></span><span class="name">'+deco.name[$lang]+'</a></li></span>');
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
          id = $item.data('decoration-id'),
          norecipe = (recipe.length == 0 || typeof(recipe) == 'undefined') ? true : false,
          note = $item.data('note');

      if ( $preview.data('requestRunning') ) {
        return;
      }

      $preview.data('requestRunning', true);

      if(!norecipe){
        $preview.html('<h2>'+name+'<small><i class="fas fa-spinner fa-pulse"></i></small></h2>');
      } else {
        $preview.html('<h2>'+name+'</h2>');
      }
      $preview.append('<img src="'+NETLIFY+'/assets/img/guilds/decorations/thumbs/'+id+'.jpg" class="thumbnail" onerror="this.src=\''+NETLIFY+'/assets/img/guilds/decorations/thumbs/defaut.jpg\'" />');

      if(!norecipe) {
        $preview.append('<p class="total"><strong>Prix unitaire :</strong> <span><i class="fas fa-spinner fa-pulse"></i></span></p>');
      }

      if(typeof(note) !== 'undefined' && note.length > 0) {
        note = doubleDotsToHTMLcurrencies(note);
        $preview.append('<p class="note">'+note+'</p>');
      }
      // $preview.append('<h3>Ingrédients basiques</h3><div class="ingredients"><i class="fas fa-spinner fa-pulse"></i></div>');
      // $preview.append('<h3>Détails du prix</h3><div class="prices"><i class="fas fa-spinner fa-pulse"></i></a>');

      if(recipe == 'undefined') {
        $preview.find('h2 small').html('Niveau : inconnu');
        $preview.find('.total span').html('inconnu');
        $preview.data('requestRunning', false);
        return;
      }

      if(norecipe) {
        $preview.data('requestRunning', false);
        return;
      }

      $.get(LBM_TOOLS_API + '/guilds/decorations.php?id='+recipe+'&lang='+$lang).done(function(res) {
        // console.log(res);

        var total = doubleDotsToHTMLcurrencies(res.total);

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
