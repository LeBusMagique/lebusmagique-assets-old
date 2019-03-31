$(document).ready(function() {
  $.getJSON( "https://waldolf.fr/overlay/?data=raidplanner&days=10", function(data) {
    var lbm_events_index_url = 'https://event.lebusmagique.fr/raidplanner/',
        lbm_events_view_url = lbm_events_index_url + 'events/view/',
        $target = $('#sidebar .widget').first(),
        $widget = '<div class="widget widget-raidplanner"><p class="widget-title"><a href="'+lbm_events_index_url+'" target="_blank"><img src="https://www.lebusmagique.fr/medias/images/meta-26px.png" height="24px"> Événements LBM</a></p><div class="items-container"></div></div>';

    if(typeof(data.events)!=='undefined') {
      $target.append($widget);
      $.each(data.events, function(m, n) {
        var icon = "https://www.lebusmagique.fr/medias/images/le-bus-magique.png";
        if(n.dungeon == "Migraine"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_40px-mordremoth%27s_bane_guild_decoration.png";
        }
        else if(n.dungeon == "Raid"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconeraid.png";
        }
        else if(n.dungeon == "Raid exp"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconeraid.png";
        }
        else if(n.dungeon == "Cimesèche"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_dry_top.png";
        }
        else if(n.dungeon == "Tarir"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_auric_basin.png";
        }
        else if(n.dungeon == "Repli du Dragon : Mordremoth"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_dragon-s-stand.png";
        }
        else if(n.dungeon == "Exploration"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1388038196.png";
        }
        else if(n.dungeon == "Fractale"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_iconefractalehot.png";
        }
        else if(n.dungeon == "Contrées sauvages d'argent"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_the_silverwastes.png";
        }
        else if(n.dungeon == "Succès"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_60px-arenanet_points.png";
        }
        else if(n.dungeon == "Missions de guilde"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_missionguildetrans.png";
        }
        else if(n.dungeon == "Tequatl"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_48px-tequatl.png";
        }
        else if(n.dungeon == "Confins de Givramer"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1601931.png";
        }
        else if(n.dungeon == "Farm JcJ"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_pvplobby.png";
        }
        else if(n.dungeon == "Donjon"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_ic.ne-donjon.png";
        }
        else if(n.dungeon == "Rendez-vous LBM"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_logo_transparent_lbm_64x64.png";
        }
        else if(n.dungeon == "Puzzle Jump"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_jumping-puzzles.png";
        }
        else if(n.dungeon == "McM"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_keep.png";
        }
        else if(n.dungeon == "Lac Doric"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_1635142.png";
        }
        else if(n.dungeon == "Twitch LBM"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_twitch2.png";
        }
        else if(n.dungeon == "Mont Draconis"){
          icon = "https://www.lebusmagique.fr/medias/images/1677315.png";
        }
        else if(n.dungeon == "Chasse à la prime"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_bounty_board.png";
        }
        else if(n.dungeon == "Domaine d'Istan"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_pofdomainedistan.png";
        }
        else if(n.dungeon == "Orée d'émeraude"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/24xNxdungeon_verdant-brink.png.pagespeed.ic.ni5OFVrAuL.png";
        }
        else if(n.dungeon == "Boss en folie"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/24xNxdungeon_event_boss_,P28map_icon,P29.png.pagespeed.ic.y27HPq96Fb.png";
        }
        else if(n.dungeon == "Festival des quatre vents"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_bazaar-of-the-four-winds.png";
        }
        else if(n.dungeon == "Super Adventure Box"){
          icon = "https://event.lebusmagique.fr/raidplanner/files/icons/dungeons/dungeon_630734.png";
        }
      $('.widget.widget-raidplanner .items-container').append('<div class="item item-agenda media"><div class="media-body"><h5 class="media-heading"><a href="'+lbm_events_view_url+n.id+'" target="_blank">'+n.start+'</a></h5><ul class="inline item-infos"><li><img src="'+icon+'"> ['+n.dungeon+'] <strong>'+n.title+'</strong><br />Avec <strong>'+n.user+'</strong> - Roster : <strong>'+n.roster+'</strong><br /><strong><a href="'+lbm_events_view_url+n.id+'" target="_blank">S\'INSCRIRE</a></strong></li></ul></div></div>');
      });
    }
  });
});
