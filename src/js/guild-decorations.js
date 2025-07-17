function doubleDotsToHTMLcurrencies(str) {
  str = str.replace(
    /:po:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/piecedor.png" />'
  );
  str = str.replace(
    /:pa:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-d-argent.png" />'
  );
  str = str.replace(
    /:pc:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/20px-piece-de-bronze.png" />'
  );
  str = str.replace(
    /:magievolatile:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/20px-volatile-magic.png" />'
  );
  str = str.replace(
    /:magiedeliee:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/20px-unbound-magic.png" />'
  );
  str = str.replace(
    /:cristaldegaets:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/cristal-de-gaets.png?fx=r_20" />'
  );
  str = str.replace(
    /:medaillondecourse:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/medaillonscourse.png?fx=r_20" />'
  );
  str = str.replace(
    /:coupondufestival:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/coupon-du-festival.png?fx=r_20" />'
  );
  str = str.replace(
    /:reliquefractale:/g,
    '<img src="https://www.lebusmagique.fr/medias/images/20px-relique-fractale.png" />'
  );

  return str;
}

function _uniqid() {
  return (
    new Date().getTime() + Math.floor(Math.random() * 10000 + 1)
  ).toString(16);
}

function _get_ingredients_list(recipe, items) {
  var ingredients_list = [];

  if (recipe) {
    if (typeof recipe.ingredients !== "undefined") {
      ingredients_list.push("<ul>");
      $.each(recipe.ingredients, function (k, ing) {
        var id = ing.item_id;
        var uniqid = _uniqid();
        var child = _get_ingredients_list(ing.recipe, items);
        ingredients_list.push(
          '<li class="rarity-' +
            items[id].rarity +
            '">' +
            (ing.recipe
              ? '<input type="checkbox" id="checkbox-parent-' +
                uniqid +
                '"><label for="checkbox-parent-' +
                uniqid +
                '"></label>'
              : "") +
            '<img src="' +
            items[id].icon +
            '" width="18" /> ' +
            ing.count +
            ' &times; <a href="https://db.gw2.fr/item/' +
            id +
            '" target="_blank">' +
            items[id].name +
            "</a>" +
            child +
            "</li>"
        );
      });

      if (recipe.guild_ingredients) {
        $.each(recipe.guild_ingredients, function (k, ing) {
          ingredients_list.push(
            '<li class="rarity-Guild-Ingredient"><img src="' +
              ing.upgrade.icon +
              '" width="18" /> ' +
              ing.count +
              ' &times; <a href="#!" data-guild-decorations-search="' +
              ing.upgrade.name +
              '">' +
              ing.upgrade.name +
              ' <i class="fas fa-search"></i></a></li>'
          );
        });
      }
      ingredients_list.push("</ul>");
    }
  }

  return ingredients_list.join("");
}

function _guild_decorations_i18n(lang) {
  var i18n = {
    fr: {
      title: "Décorations de hall de guilde",
      search: "Rechercher un objet",
      level: "Niveau :",
      up: "Prix unitaire :",
      unknown: "inconnu",
      pricedetails: "Détails du prix",
      basicingredients: "Ingrédients basiques",
      item: "Objet",
      qty: "Qt",
      unitprice: "Prix unitaire",
      totalprice: "Prix total",
    },
    en: {
      title: "Guild hall decorations",
      search: "Looking for an item",
      level: "Level:",
      up: "Unit price:",
      unknown: "unknown",
      pricedetails: "Price details",
      basicingredients: "Basic ingredients",
      item: "Item",
      qty: "Qty",
      unitprice: "Unit price",
      totalprice: "Total price",
    },
    de: {
      title: "Zunfthalle Dekorationen",
      search: "Suchobjekt eingeben",
      level: "Level:",
      up: "Stückpreis:",
      unknown: "unbekannte",
      pricedetails: "Preisdetails",
      basicingredients: "Basis-Zutaten",
      item: "Objekt",
      qty: "Anz",
      unitprice: "Stückpreis",
      totalprice: "Gesamtpreis",
    },
    es: {
      title: "Decoraciones de la sala del gremio",
      search: "Buscar objeto",
      level: "Nivel :",
      up: "Precio unitario :",
      unknown: "desconocido",
      pricedetails: "Detalles de los precios",
      basicingredients: "Ingredientes basicos",
      item: "Objeto",
      qty: "Cant.",
      unitprice: "Precio unitario",
      totalprice: "Precio total",
    },
  };

  return i18n[lang];
}

function _guild_decorations_langs(langs, lang) {
  var langsList = [];

  langsList.push('<ul class="lang list-inline">');
  $.each(langs, function (k, v) {
    langsList.push(
      '<li><a href="#!" class="' +
        (v === lang ? "current" : "") +
        '" data-lang="' +
        v +
        '">' +
        v +
        "</a></li>"
    );
  });
  langsList.push("</ul>");
  langsList = langsList.join("");

  return langsList;
}

function _guild_decorations_displays(displays, display) {
  var displaysList = [];

  var icons = {
    list: '<i class="fas fa-list"></i>',
    icons: '<i class="fas fa-th"></i>',
  };

  displaysList.push('<ul class="display list-inline">');
  $.each(displays, function (k, v) {
    if (typeof icons[v] !== "undefined") {
      displaysList.push(
        '<li><a href="#!" class="' +
          (v === display ? "current" : "") +
          '" data-display="' +
          v +
          '">' +
          icons[v] +
          "</a></li>"
      );
    } else {
      displaysList.push(
        '<li><a href="#!" class="' +
          (v === display ? "current" : "") +
          '" data-display="' +
          v +
          '">' +
          v +
          "</a></li>"
      );
    }
  });
  displaysList.push("</ul>");
  displaysList = displaysList.join("");

  return displaysList;
}

function _init_guild_decorations() {
  var $guilddecorations = $("#main").find("div[data-guild-decorations]");
  var $lang = localStorage.getItem("lbm_guild_decorations_lang");
  var langs = ["fr", "en", "de", "es"];

  if (!$lang || langs.indexOf($lang) < 0) {
    $lang = "fr";
  }

  var $display = localStorage.getItem("lbm_guild_decorations_display");
  var displays = ["icons", "list"];

  if (!$display || displays.indexOf($display) < 0) {
    $display = "icons";
  }

  var i18n = _guild_decorations_i18n($lang);

  if ($guilddecorations.length > 0) {
    var langsList = _guild_decorations_langs(langs, $lang);
    var displaysList = _guild_decorations_displays(displays, $display);

    $guilddecorations.html(
      '<div id="toolbar"><h1>' +
        i18n.title +
        '</h1><div class="tools"><input type="text" id="search" placeholder="' +
        i18n.search +
        '">' +
        displaysList +
        langsList +
        '</div></div><div id="decorations"><i class="fas fa-spinner fa-pulse"></i></div>'
    );

    $.get(NETLIFY + "/assets/json/decorations.json").done(function (res) {
      // $.get('http://lbm-assets.local/assets/json/decorations.json').done(function(res) {

      // console.log(res);

      var items = [];

      items.push('<ul class="icons">');

      $.each(res, function (i, deco) {
        items.push(
          '<li><a href="#!" data-decoration-id="' +
            deco.id +
            '" data-recipe-id="' +
            (typeof deco.recipe !== "undefined" ? deco.recipe : "") +
            '" data-decoration-name="' +
            deco.name[$lang] +
            '" title="' +
            deco.name[$lang] +
            '" data-note="' +
            (typeof deco.note !== "undefined" ? deco.note : "") +
            '"><span class="icon icon-' +
            deco.id +
            '"></span><span class="name">' +
            deco.name[$lang] +
            "</a></li></span>"
        );
      });

      items.push("</ul>");

      $guilddecorations
        .find("#decorations")
        .html(
          items.join("") +
            '<div class="preview"><div class="sticked"></div></div>'
        );

      if ($display !== displays[0]) {
        $(
          '[data-guild-decorations] .tools a[data-display="' + $display + '"]'
        ).trigger("click");
      }
    });

    var requested = 0;

    $(document).on(
      "click",
      "[data-guild-decorations] #decorations ul li a[data-decoration-id]",
      function (e) {
        e.preventDefault();

        var $item = $(this);
        ($preview = $guilddecorations.find(".preview .sticked")),
          (recipe = $item.data("recipe-id")),
          (name = $item.data("decoration-name")),
          (id = $item.data("decoration-id")),
          (norecipe =
            recipe.length == 0 || typeof recipe == "undefined" ? true : false),
          (note = $item.data("note"));

        if ($preview.data("requestRunning")) {
          return;
        }

        $preview.data("requestRunning", true);

        if (!norecipe) {
          $preview.html(
            "<h2>" +
              name +
              '<small><i class="fas fa-spinner fa-pulse"></i></small></h2>'
          );
        } else {
          $preview.html("<h2>" + name + "</h2>");
        }
        $preview.append(
          '<img src="' +
            NETLIFY +
            "/assets/img/guilds/decorations/thumbs/" +
            id +
            '.jpg" class="thumbnail" onerror="this.src=\'' +
            NETLIFY +
            "/assets/img/guilds/decorations/thumbs/defaut.jpg'\" />"
        );

        if (!norecipe) {
          $preview.append(
            '<p class="total"><strong>' +
              i18n.up +
              '</strong> <span><i class="fas fa-spinner fa-pulse"></i></span></p>'
          );
        }

        if (typeof note !== "undefined" && note.length > 0) {
          note = doubleDotsToHTMLcurrencies(note);
          $preview.append('<p class="note">' + note + "</p>");
        }
        // $preview.append('<h3>Ingrédients basiques</h3><div class="ingredients"><i class="fas fa-spinner fa-pulse"></i></div>');
        // $preview.append('<h3>Détails du prix</h3><div class="prices"><i class="fas fa-spinner fa-pulse"></i></a>');

        if (recipe == "undefined") {
          $preview.find("h2 small").html(i18n.level + " " + i18n.unknown);
          $preview.find(".total span").html("inconnu");
          $preview.data("requestRunning", false);
          return;
        }

        if (norecipe) {
          $preview.data("requestRunning", false);
          return;
        }

        $.get(
          LBM_TOOLS_API +
            "/guilds/decorations.php?id=" +
            recipe +
            "&lang=" +
            $lang
        ).done(function (res) {
          // console.log(res);

          var total = doubleDotsToHTMLcurrencies(res.total);

          $preview
            .find("h2 small")
            .html(i18n.level + " " + res.recipe.min_rating);
          $preview.find(".total span").html(total);

          // Liste des ingrédients

          if (res.recipe) {
            $preview.append(
              "<h2>" +
                i18n.basicingredients +
                '</h2><div class="ingredients">' +
                _get_ingredients_list(res.recipe, res.items) +
                "</div>"
            );
          }

          // Détails du prix

          if (typeof res.prices !== "undefined") {
            var tbPrices = [];
            tbPrices.push(
              "<h2>" +
                i18n.pricedetails +
                '</h2><div style="overflow-x:auto;"><table cellpadding="5" cellspacing="0" border="1"><thead><tr><th>' +
                i18n.item +
                "</th><th>" +
                i18n.qty +
                "</th><th>" +
                i18n.unitprice +
                "</th><th>" +
                i18n.totalprice +
                "</th></tr></thead><tbody>"
            );
            $.each(res.prices, function (k, v) {
              tbPrices.push(
                '<tr><td class="rarity-' +
                  v.rarity +
                  '"><img src="' +
                  v.icon +
                  '" width="18" /> ' +
                  v.name +
                  "</td><td>" +
                  v.quantity +
                  "</td><td>" +
                  doubleDotsToHTMLcurrencies(v.unit_price) +
                  "</td><td>" +
                  doubleDotsToHTMLcurrencies(v.total_price) +
                  "</td></tr>"
              );
            });
            tbPrices.push(
              "</tbody></table></div><p><small>" +
                res.last_update +
                "</small></p>"
            );
            $preview.append(tbPrices.join(""));
          }

          $preview.data("requestRunning", false);
        });
      }
    );

    $(document).on(
      "keyup",
      "[data-guild-decorations] .tools input#search",
      function (e) {
        var $ipt = $(this),
          val = $ipt.val();

        var input, filter, li, txtValue;

        input = $(this);
        filter = input.val().toUpperCase();
        li = $guilddecorations.find("#decorations ul").children("li");

        $.each(li, function (k, v) {
          var $item = $(v);

          txtValue = $item.children("a").data("decoration-name").toUpperCase();
          if (txtValue.indexOf(filter) > -1) {
            $item.show();
          } else {
            $item.hide();
          }
        });
      }
    );

    $(document).on("click", "[data-guild-decorations-search]", function (e) {
      e.preventDefault();

      var txt = $(this).data("guild-decorations-search");
      $("[data-guild-decorations] .tools input#search").val(txt).keyup();
    });

    $(document).on(
      "click",
      "[data-guild-decorations] .tools a[data-display]",
      function (e) {
        e.preventDefault();

        var display = $(this).data("display");
        $guilddecorations
          .find("#decorations ul")
          .removeClass()
          .addClass(display);
        $guilddecorations.find("ul.display li a").removeClass("current");
        $(this).addClass("current");
        localStorage.setItem("lbm_guild_decorations_display", display);
      }
    );

    $(document).on(
      "click",
      "[data-guild-decorations] .tools a[data-lang]",
      function (e) {
        e.preventDefault();

        var lang = $(this).data("lang");
        localStorage.setItem("lbm_guild_decorations_lang", lang);
        document.location.reload(true);
      }
    );
  }
}

$(document).ready(function () {
  _init_guild_decorations();
});
