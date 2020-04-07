
function _init_discord_events() {

  var $discordEvents = $('body').find('[data-discord-events]');

  if($discordEvents.length > 0) {

    $.get('https://event.lebusmagique.fr/?page=widget').done(function(res) {
      var items = [];

      if(res.length > 0) {

        items.push('<div class="lebusmagique-raidplanner">');
        items.push('<div class="raidplanner-title">Événements du Bus Magique</div><p>Informations et inscription dans le canal #evenements de notre Discord.</p>');

        res.forEach(function(event) {
          items.push('<div class="raidplanner-event">');
          items.push('<h5>'+event.start_at_txt+'</h5>');
          items.push('<div class="event-infos"><div class="event-image"><img src="'+event.icon+'" /></div><div class="event-details"><p><strong>'+event.title+'</strong></p><p>Avec <strong>'+event.leader+'</strong> | Roster&nbsp;: <strong>'+event.roster+'</strong></p></div></div>');
          items.push('</div><!-- .raidplanner-event -->');

        });

        items.push('<a href="https://event.lebusmagique.fr" target="_blank" class="btn event-button">Tous les évènements</a>');
        items.push('</div><!-- .lebusmagique-raiplanner -->');


        $('[data-discord-events]').each(function() {

          var target = $(this);

          target.html('');

          if(items.length > 0) {
            target.html(items.join(''));
          }

        });

      }
    });


  }

}


$(document).ready(function() {
  _init_discord_events();
});
