
function _init_guild_upgrades() {

  var $guildupgrades = $('#content-area').find('div[data-guild-upgrades]');

  if($guildupgrades.length > 0) {

    $('#content-area div[data-guild-upgrades]').each(function() {

      var upgrades = $(this);
      var form;

      form =  '<form id="guild-upgrades-form">' +
              '<div id="guild-upgrades-api-key"><label>Votre clé API</label><input type="text" /></div>' +
              '<div id="guild-upgrades-guilds"></div>' +
              '<button type="submit">Envoyer</button>' +
              '</form>';

      $guildupgrades.html(form);

      $('#guild-upgrades-form').on('submit', function(e) {
        console.log('guild-upgrades-form sent');
        return false;
      });

      console.log('xx');


      return;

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

  _init_guild_upgrades();

});
