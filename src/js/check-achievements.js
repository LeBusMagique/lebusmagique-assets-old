function check_achievements_api_key() {
  var achievements_api_key = localStorage.getItem("achievements_api_key");
  if (achievements_api_key) {
    $("#achievements_api_key").val(achievements_api_key);
  }

  $(document).on("click", "#achievements_send", function () {
    localStorage.setItem(
      "achievements_api_key",
      $("#achievements_api_key").val()
    );
    check_achievements();
  });

  $("#achievements_reset").on("click", function () {
    localStorage.removeItem("achievements_api_key");
    $("#achievements_api_key").val("").focus();
    check_achievements();
  });
}

function check_achievements() {
  var achievements_api_key = $("#achievements_api_key").val();
  var reload_data;

  var achievements = $("span.check[class*=achievement_]");
  var ids = new Array();
  var icon_key = '<i class="fa fa-key"></i>';
  var icon_lock = '<i class="fa fa-lock"></i>';
  var icon_check = '<i class="fa fa-check"></i>';
  var icon_times = '<i class="fa fa-times"></i>';
  var icon_times_pending = '<i class="fa fa-times pending"></i>';
  var icon_anet_points =
    '<img alt="20px arenanet points" height="20" src="https://www.lebusmagique.fr/medias/images/20px-arenanet-points.png" width="20">';

  achievements.html(icon_key);

  if (achievements_api_key.length == 0) {
    clearTimeout(reload_data);
    return;
  }

  achievements.each(function (k, ach) {
    var $clss = $(ach).attr("class");

    var ach_id = /achievement_([0-9]*)/i;
    var found = $clss.match(ach_id);

    if (found) {
      var id = found[1];

      if (ids.indexOf(id) < 0) {
        ids.push(found[1]);
      }
    }
  });

  if (ids) {
    ids = ids.join();

    $.getJSON(
      "https://api.guildwars2.com/v2/achievements",
      {
        ids: ids,
      },
      function (ach) {
        var achievements = [];
        $.each(ach, function (k, v) {
          achievements[v.id] = v;
        });

        $.getJSON(
          "https://api.guildwars2.com/v2/account/achievements",
          {
            ids: ids,
            access_token: achievements_api_key,
          },
          function (my) {
            $(".check").html(icon_times);
            if (
              localStorage.getItem("achievements_api_key") !==
              achievements_api_key
            ) {
              localStorage.setItem(
                "achievements_api_key",
                achievements_api_key
              );
            }

            $.each(my, function (k, v) {
              if (v.repeated) {
                var my_points = achievements[v.id].tiers[0].points * v.repeated,
                  point_cap = achievements[v.id].point_cap;

                if (my_points >= achievements[v.id].point_cap) {
                  $(".check.achievement_" + v.id).html(icon_check);
                } else {
                  $(".check.achievement_" + v.id).html(
                    '<span class="inpr">' +
                      icon_times_pending +
                      "(" +
                      v.current +
                      "<small>/" +
                      v.max +
                      "</small> - " +
                      my_points +
                      "<small>/" +
                      point_cap +
                      "</small>" +
                      icon_anet_points +
                      ")</span>"
                  );
                }
              } else if (typeof v.unlocked !== "undefined" && !v.unlocked) {
                $(".check.achievement_" + v.id).html(icon_lock);
              } else if (v.done) {
                $(".check.achievement_" + v.id).html(icon_check);
              } else if (v.current < v.max) {
                $(".check.achievement_" + v.id)
                  .not('[class*="text_"]')
                  .not('[class*="item_"]')
                  .not('[class*="minipet_"]')
                  .not('[class*="skin_"]')
                  .html(
                    '<span class="inpr">(' +
                      v.current +
                      "<small>/" +
                      v.max +
                      "</small>)</span>"
                  );
              }

              if (
                "undefined" !== typeof v.bits &&
                "undefined" !== typeof achievements[v.id].bits
              ) {
                $.each(v.bits, function (i, b) {
                  var bid = achievements[v.id].bits[b].id;
                  var btype = achievements[v.id].bits[b].type;

                  if (btype == "Text") {
                    var bit = btype + "_" + v.id + "_" + b;
                  } else {
                    var bit = btype + "_" + bid;
                  }

                  $(".check." + bit.toLowerCase()).html(icon_check);
                });
              }
            });
          }
        );
      }
    );
  }

  reload_data = setTimeout(function () {
    // console.log('RELOAD');
    check_achievements();
  }, 300000);
}

function init_check_achievements_form() {
  var target;

  if ($(document).find("aside#sidebar").length > 0) {
    target = $("aside#sidebar #sidebar-inner > .widget").first();
  } else {
    target = $("#main #view-page .rows > .row-container").first();
  }
  if (document.URL.indexOf("/en/") >= 0) {
    target.before(
      '<div id="check-achievements-form">' +
        "<h4>Follow your progress</h4>" +
        '<div class="inner">' +
        '<p><a href="https://account.arena.net/applications/create" target="_blank">Create an API key</a>  (check "progression") and paste it in the field below to see how well you\'ve progressed with your achievements. Data are updated every 5 minutes.</p>' +
        '<p><strong>Légende :</strong> <i class="fa fa-key"></i> API key required <i class="fa fa-lock"></i> To unlock <i class="fa fa-times" style="color:red;"></i> To do <i class="fa fa-check" style="color:lightgreen;"></i> Completed</p>' +
        '<input type="text" id="achievements_api_key" placeholder="Paste your API key here" class="input-block-level">' +
        '<button id="achievements_send" class="btn btn-primary">Apply</button>' +
        '<button id="achievements_reset" class="btn btn-error pull-right">Reset</button>' +
        "</div>" +
        "</div>"
    );
  } else {
    target.before(
      '<div id="check-achievements-form">' +
        "<h4>Suivez votre progression</h4>" +
        '<div class="inner">' +
        '<p><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "progression") et collez-la dans le champ ci-dessous pour connaître votre avancement des succès suivants. Les données sont mises à jour toutes les 5 minutes.</p>' +
        '<p><strong>Légende :</strong> <i class="fa fa-key"></i> Clé d\'API requise <i class="fa fa-lock"></i> À déverrouiller <i class="fa fa-times" style="color:red;"></i> À faire <i class="fa fa-check" style="color:lightgreen;"></i> Terminé</p>' +
        '<input type="text" id="achievements_api_key" placeholder="Collez votre clé puis validez" class="input-block-level">' +
        '<button id="achievements_send" class="btn btn-primary">Valider</button>' +
        '<button id="achievements_reset" class="btn btn-error pull-right">Réinitialiser</button>' +
        "</div>" +
        "</div>"
    );
  }
}

function _init_check_achievements() {
  var $achievements = $(document).find("span.check[class*=achievement_]");

  if ($achievements.length > 0) {
    // @todo : Chercher s'il existe la sidebar, et ajouter le formulaire, ou l'ajouter dans le corps de la page
    init_check_achievements_form();
    check_achievements_api_key();
    check_achievements();
  }
}

$(document).ready(function () {
  _init_check_achievements();
});
