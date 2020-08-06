
function _init_discord_events() {

  var $discordEvents = $('body').find('[data-discord-events]');

  if($discordEvents.length > 0) {

    $.get('https://v2.lebusmagique.fr/fr/events/widget').done(function(res) {
      var items = [];

      if(res.length > 0) {

        items.push('<div class="lebusmagique-raidplanner">');
        items.push('<div class="raidplanner-title">Événements du Bus Magique</div><p>Informations et inscription dans le canal #evenements de notre Discord.</p>');

        var i = 0;
        res.forEach(function(event) {
          if(i < 10) {
            items.push('<div class="raidplanner-event">');
            items.push('<h5>'+event.start_at_txt+'</h5>');
            items.push('<div class="event-infos"><div class="event-image"><img src="'+event.icon+'" /></div><div class="event-details"><p><strong>'+event.title+'</strong></p><p>Avec <strong>'+event.leader+'</strong> | Roster&nbsp;: <strong>'+event.roster+'</strong></p></div></div>');
            items.push('</div><!-- .raidplanner-event -->');
          }
          i++;
        });

        items.push('<a href="https://v2.lebusmagique.fr/fr/events" target="_blank" class="btn event-button">Tous les événements</a>');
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
