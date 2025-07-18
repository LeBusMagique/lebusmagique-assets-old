
function event_get_icon(dungeon) {
  var icon = "https://www.lebusmagique.fr/medias/images/le-bus-magique.png";
  if(dungeon == "Migraine"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_40px-mordremoth%27s_bane_guild_decoration.png";
  }
  else if(dungeon == "Raid"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconeraid.png";
  }
  else if(dungeon == "Raid exp"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconeraid.png";
  }
  else if(dungeon == "Cimesèche"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_dry_top.png";
  }
  else if(dungeon == "Tarir"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_auric_basin.png";
  }
  else if(dungeon == "Repli du Dragon : Mordremoth"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_dragon-s-stand.png";
  }
  else if(dungeon == "Exploration"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1388038196.png";
  }
  else if(dungeon == "Fractale"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconefractalehot.png";
  }
  else if(dungeon == "Contrées sauvages d'argent"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_the_silverwastes.png";
  }
  else if(dungeon == "Succès"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_60px-arenanet_points.png";
  }
  else if(dungeon == "Missions de guilde"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_missionguildetrans.png";
  }
  else if(dungeon == "Tequatl"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_48px-tequatl.png";
  }
  else if(dungeon == "Confins de Givramer"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1601931.png";
  }
  else if(dungeon == "Farm JcJ"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_pvplobby.png";
  }
  else if(dungeon == "Donjon"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_ic.ne-donjon.png";
  }
  else if(dungeon == "Rendez-vous LBM"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_logo_transparent_lbm_64x64.png";
  }
  else if(dungeon == "Puzzle Jump"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_jumping-puzzles.png";
  }
  else if(dungeon == "McM"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_keep.png";
  }
  else if(dungeon == "Lac Doric"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1635142.png";
  }
  else if(dungeon == "Twitch LBM"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_twitch2.png";
  }
  else if(dungeon == "Mont Draconis"){
    icon = "https://www.lebusmagique.fr/medias/images/1677315.png";
  }
  else if(dungeon == "Chasse à la prime"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_bounty_board.png";
  }
  else if(dungeon == "Domaine d'Istan"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_pofdomainedistan.png";
  }
  else if(dungeon == "Orée d'émeraude"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_verdant-brink.png";
  }
  else if(dungeon == "Boss en folie"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_event_boss_%28map_icon%29.png";
  }
  else if(dungeon == "Festival des quatre vents"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_bazaar-of-the-four-winds.png";
  }
  else if(dungeon == "Super Adventure Box"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_630734.png";
  }
  else if(dungeon == "Chute draconique"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_ep6chutedraconique.png";
  }
  else if(dungeon == "Méta"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_casinoblitz.png";
  }
  else if(dungeon == "Mission d'attaque"){
    icon = "http://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_missiondattaque.png";
  }
  else if(dungeon == "Le Bus Maudit"){
    icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_logohalloweenlbmvicone.png";
  }

  return icon;
}


function _init_raidplanner() {

  // console.log('_init_raidplanner()');

  var $raidplanner = $('body').find('[data-raidplanner]');

  if($raidplanner.length > 0) {

    $.get('https://waldolf.fr/overlay/?data=raidplanner&days=10').done(function(res) {
      var items = [];

      if(res.length > 0) {
        var data = JSON.parse(res);

        if(typeof(data.events) != 'undefined') {

          var events = data.events;

          items.push('<div class="lebusmagique-raidplanner card-header">');
          items.push('<div class="raidplanner-title h3">Événements du Bus Magique</div>');

          events.forEach(function(event) {
            var icon = event_get_icon(event.dungeon);
            var link = 'https://event.lebusmagique.fr/raidplanner/events/view/';

            items.push('<div class="raidplanner-event">');
            items.push('<h5><a href="'+link+event.id+'" target="_blank">'+event.start+'</a></h5>');
            items.push('<div class="event-infos"><div class="event-image"><img src="'+icon+'" /></div><div class="event-details"><p><small>['+event.dungeon+']</small> <strong>'+event.title+'</strong></p><p>Avec <strong>'+event.user+'</strong> | Roster&nbsp;: <strong>'+event.roster+'</strong></p><p><a href="'+link+event.id+'" class="event-button btn btn-secondary btn-sm" target="_blank">S\'inscrire</a></p></div></div>');
            items.push('</div><!-- .raidplanner-event -->');

          });

          items.push('</div><!-- .lebusmagique-raiplanner -->');

        }


        $('[data-raidplanner]').each(function() {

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
  _init_raidplanner();
});
