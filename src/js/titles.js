function get_titles() {
  var $titles_api_key = $("[data-titles] input#titles_api_key");
  if ($titles_api_key.val().length > 0) {
    $.getJSON(
      "https://api.guildwars2.com/v2/account/titles?access_token=" +
        $titles_api_key.val(),
      function (data) {
        $("[data-titles] span#titles_i_have").text(data.length);

        $.each(data, function (i, title) {
          $('[data-titles] tr[data-title="' + title + '"]').hide();

          if (
            localStorage.getItem("titles_api_key") !== $titles_api_key.val()
          ) {
            localStorage.setItem("titles_api_key", $titles_api_key.val());
          }
        });
      }
    ).fail(function (e) {
      var titles_error_msg = e.responseJSON.text;
      switch (titles_error_msg) {
        case "Invalid access token":
          alert("Clé API invalide");
          $titles_api_key.val("").focus();
          break;

        case "requires scope progression":
          alert('Vous devez utiliser une clé avec un accès à "progression".');
          $titles_api_key.val("").focus();
          break;
      }
    });
  } else {
    alert("Merci de renseigner une clé API.");
    $titles_api_key.focus();
  }
}

function chunkArray(myArray, chunk_size) {
  var results = [];

  while (myArray.length) {
    results.push(myArray.splice(0, chunk_size));
  }

  return results;
}

function _init_titles() {
  var $titles = $("#main").find("div[data-titles]");

  if ($titles.length > 0) {
    $("#main [data-titles]").each(function () {
      var _titles_ids;

      $.getJSON("https://api.guildwars2.com/v2/titles", function (res) {
        if (res) {
          var _max = res.length,
            _form =
              '<p><label for="titles_api_key"><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "progression") et collez-la dans le champ ci-dessous pour connaître les titres qu\'il vous manque.</label><input type="text" id="titles_api_key" placeholder="Copiez votre clé puis validez" class="input-block-level" /><button id="titles_send" class="btn btn-primary">Quels titres me manquent ?</button><button id="titles_reset" class="btn btn-error pull-right">Réinitialiser</button></p><p><strong>Vous avez <span id="titles_i_have">0</span>/<span id="titles_max">' +
              _max +
              "</span> titres.</strong></p>";

          var _ids = chunkArray(res, 148);

          var tr = [];

          $.each(_ids, function (k, ids) {
            var ids = ids.join(",");

            $.get("https://api.guildwars2.com/v2/titles", { ids: ids }).done(
              function (res) {
                $.each(res, function (k, v) {
                  var id = v.id;
                  var name = v.name;

                  if (typeof _titles[id] !== "undefined") {
                    var title = _titles[id],
                      guide = title.guide,
                      ach = title.achievement,
                      cat =
                        '<a href="' +
                        title.liencategory +
                        '" target="_blank">' +
                        title.category +
                        "</a>",
                      cont = title.contenu,
                      obj =
                        typeof title.info !== "undefined"
                          ? '<a href="' +
                            guide +
                            '" target="_blank">' +
                            ach +
                            "</a> (" +
                            title.info +
                            ")"
                          : '<a href="' +
                            guide +
                            '" target="_blank">' +
                            ach +
                            "</a>",
                      objectif =
                        typeof v.achievement !== "undefined"
                          ? "" + obj + ""
                          : "Obtenu à " +
                            v.ap_required +
                            '<img src="https://www.lebusmagique.fr/medias/images/20px-arenanet-points.png" />';

                    tr.push(
                      '<tr data-title="' +
                        id +
                        '"><td><img src="https://www.lebusmagique.fr/medias/images/20px-title-icon.png" /> ' +
                        name +
                        " </td><td>" +
                        cont +
                        "</td><td>" +
                        cat +
                        "</td><td>" +
                        objectif +
                        "</td></tr>"
                    );
                  } else {
                    tr.push(
                      '<tr data-title="' +
                        id +
                        '"><td colspan="4"><img src="https://www.lebusmagique.fr/medias/images/20px-title-icon.png" /> ' +
                        name +
                        " (Titre n°" +
                        id +
                        "), <em>informations manquantes</em></td></tr>"
                    );
                  }
                });

                $titles.html(
                  _form +
                    '<table class="table" width="100%" id="titles"><thead><tr class="thead"><th>Titre</th><th>Contenu</th><th>Catégorie</th><th>Objectif</th></tr></thead>' +
                    tr.join("") +
                    "</tbody></table>"
                );

                var titles_api_key = localStorage.getItem("titles_api_key");

                if (titles_api_key) {
                  $("[data-titles] input#titles_api_key").val(titles_api_key);
                  get_titles();
                }

                $titles.find("table").tablesorter();
              }
            );
          });
        } // if res
      }).fail(function (d) {
        var tr = [];
        var error =
          "<p style=\"color: red;\">Impossible de récupérer les titres via l'API, merci de réessayer plus tard.<br />Si le problème persiste, n'hésitez pas à nous le signaler dans les commentaires.</p>";

        $.each(_titles, function (k, title) {
          var cat =
              '<a href="' +
              title.liencategory +
              '" target="_blank">' +
              title.category +
              "</a>",
            cont = title.contenu,
            obj =
              typeof title.achievement !== "undefined"
                ? '<a href="' +
                  title.guide +
                  '" target="_blank">' +
                  title.achievement +
                  "</a> (" +
                  title.info +
                  ")"
                : '<a href="' +
                  title.guide +
                  '" target="_blank">' +
                  title.achievement +
                  "</a>",
            objectif =
              typeof title.info !== "undefined"
                ? "" + obj + ""
                : "Obtenu à " +
                  title.points +
                  '<img src="https://www.lebusmagique.fr/medias/images/20px-arenanet-points.png" />';

          tr.push(
            '<tr data-title="' +
              k +
              '"><td><img src="https://www.lebusmagique.fr/medias/images/20px-title-icon.png" />' +
              title.name +
              "</td><td>" +
              title.contenu +
              "</td><td>" +
              title.category +
              "</td><td>" +
              objectif +
              "</td></tr>"
          );
        });

        $titles.html(
          error +
            '<table class="table" width="100%" id="titles"><thead><tr class="thead"><th>Titre</th><th>Contenu</th><th>Catégorie</th><th>Objectif</th></tr></thead>' +
            tr.join("") +
            "</tbody></table>"
        );
        $titles.find("table").tablesorter();
      });
    });
  }

  $(document).on("click", "[data-titles] button#titles_send", function () {
    get_titles();
  });

  $(document).on("click", "[data-titles] button#titles_reset", function () {
    localStorage.removeItem("titles_api_key");
    $("[data-titles] tr[data-title]").show();
    $("#titles_api_key").val("").focus();
    $("#titles_i_have").text(0);
  });
}

$(document).ready(function () {
  _init_titles();
});
