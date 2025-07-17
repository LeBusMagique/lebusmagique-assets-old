String.prototype.capitalize = function () {
  return this.charAt(0).toUpperCase() + this.slice(1);
};

function itemstats_format_name(name) {
  if (typeof name == "undefined") {
    return "sans nom";
  } else {
    name = name.replace(/(^[du])\w\s+/g, "");

    return name.capitalize();
  }
}

function itemstats_uniqid() {
  return (
    new Date().getTime() + Math.floor(Math.random() * 10000 + 1)
  ).toString(16);
}

function _init_itemstats() {
  var $itemstats = $("#main").find("[data-itemstats]");

  // console.log($itemstats.length);

  if ($itemstats.length > 0) {
    $("#main [data-itemstats]").each(function () {
      var itemstats = $(this);

      if (
        typeof itemstats.data("id") !== "undefined" &&
        !isNaN(parseInt(itemstats.data("id")))
      ) {
        var iid = parseInt(itemstats.data("id"));
        var inner = itemstats.html();

        itemstats.html("Chargement en cours...");

        $.get("https://api.guildwars2.com/v2/items/" + iid)
          .done(function (res) {
            if (typeof res.details.infix_upgrade !== "undefined") {
              $.get(
                "https://api.guildwars2.com/v2/itemstats/" +
                  res.details.infix_upgrade.id +
                  "?lang=fr"
              ).done(function (res) {
                if (res) {
                  return itemstats.html(itemstats_format_name(res.name));
                }
              });
            } else if (typeof res.details.stat_choices !== "undefined") {
              var ids = res.details.stat_choices.join(",");
              var stats_name = new Array();
              // console.log(ids);
              $.get(
                "https://api.guildwars2.com/v2/itemstats?ids=" +
                  ids +
                  "&lang=fr"
              ).done(function (res) {
                if (res) {
                  var uniqid = itemstats_uniqid();

                  $.each(res, function (k, v) {
                    stats_name.push(itemstats_format_name(v.name));
                  });

                  stats_name.sort();

                  return itemstats.html(
                    '<a href="#itemstats-details-' +
                      uniqid +
                      '" data-lity><i class="fas fa-plus-square"></i>&nbsp;Stats au choix</a><div id="itemstats-details-' +
                      uniqid +
                      '" class="lity-hide"><p><strong>Statistiques au choix&nbsp;:</strong></p><ul><li>' +
                      stats_name.join("</li><li>") +
                      "</li></ul></div>"
                  );
                }
              });
            }
          })
          .fail(function (error) {
            var msg;

            switch (error.status) {
              case 404:
                msg = "objet introuvable";
                break;
              default:
                msg = "impossible de charger les stats de l'objet";
            }

            msg = '<em style="color: red;">(' + msg + ")</em>";

            return itemstats.html(inner + " " + msg);
          });
      } else {
        return itemstats.html(
          inner +
            ' <em style="color: red;">(vous devez spécicifier un data-id valide)</em>'
        );
      }
    });
  }
}

$(document).ready(function () {
  _init_itemstats();
});
