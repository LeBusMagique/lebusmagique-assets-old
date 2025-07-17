/**

Farm des clés du Lion noir

- Indication de la clé API
- Choix du personnage concerné

--> enregistrer les deux infos pour les charger/envoyer les requêtes

- Charger une petite liste pour vérifier que les choix à la création sont justes (API: /backstory)
- Charger une petite fenêtre pour présenter le personnage (API: /core)
- Charger les choix de l'histoire (API: /quests) à  recharger toutes les 5 minutes


https://api.guildwars2.com/v2/quests?ids=15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,97,98,100,101,102,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,144,145,147,148,150,151,152,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,191,192,194,195,197,198,199,200,201,202,203,

https://api.guildwars2.com/v2/quests?ids=204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,241,243,244,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,358,359,360,361,362,363,364,365,366,367,368,369,371,372,373,374,375,377,378,379,380,381,383,384,385,386,387,388,389,390,391,392,393,398,401,402,404,405,407,408,409,410,411,413,415,417,418,

https://api.guildwars2.com/v2/quests?ids=419,421,423,425,426,429,431,432,435,436,437,440,441,442,443,444,446,447,448,449,451,452,453,454,455,456,457,458,459,460,461,462,464,466,468,469,472,473,475,477,479,480,481,482,483,484,486,488,491,493,496,499,500,501,503,504,505,506,508,509,511,513,519,521,525,526,527,529,532,533,535,536,537,538,539,540,542,543,544,545,546,547,548,549,551,552


Documentation :

- https://wiki.guildwars2.com/wiki/API:2/quests
- https://wiki.guildwars2.com/wiki/API:2/characters/:id/quests


API :
- https://api.guildwars2.com/v2/characters/Loki%20Tsune/quests?access_token=BECC9FE0-FB9F-0C46-81DB-F864E9216DD1E5B15E0A-FDB9-490C-B92C-F75D754F98C4


Le Bus Magique :
- https://www.lebusmagique.fr/pages/guides/farm/farm-des-cle-du-lion-noir.html

 */

var _farm_cles_chapters = {
  "chapitre-1": {
    name: "Chapitre 1",
    steps: {
      "step-117": {
        name: "Défense de Shaemoor",
        level: "1",
        tips: [
          "<strong>Courez jusqu'à l'élémentaire de terre,</strong> ignorez les PNJ et passez par l'eau à côté de la garnison, finissez la chaine d'événements.",
          'Au Promontoire divin, <strong>montez au niveau 10+ et débloquez</strong> <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button> à l\'étage.',
        ],
      },
      "step-124": {
        name: "En voie de guérison",
        level: "10",
        tips: [
          "<strong>Parlez au PNJ puis allez directement en haut, où Ted Gros Nez va aller</strong> et attendez-le là. Ensuite, tuez tous les ennemis tout en revenant au rez-de-chaussée.",
        ],
      },
      "step-116": {
        name: "Fournitures volées",
        level: "10",
        tips: [
          'À <copy-button id="copy-button" target-text="[&BO8AAAA=]">%%pdp%% Shaemoor</copy-button>, parlez au lieutenant Francis.',
          "Dans l'instance, <strong>ignorez les bandits et allez directement à la fin.</strong> Combattez Jacques et les gardes qui l'aident.",
          'Retournez voir Francis, aux <copy-button id="copy-button" target-text="[&BPAAAAA=]">%%pdp%% Champs</copy-button>.',
          'À <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button>, rapportez les médicament à André l\'aubergiste.',
        ],
      },
      "step-113": {
        name: "Infiltration",
        level: "10",
        tips: [
          'À <copy-button id="copy-button" target-text="[&BO8AAAA=]">%%pdp%% Shaemoor</copy-button>, faites l\'instance rapidement : récupérez les mèches et parlez aux 3 PNJ.',
          'Au <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button>, allez voir Logan et passez la discussion et choisissez <strong>"Je vais aider à défendre l\'orphelinat".</strong>',
        ],
      },
      "step-111": {
        name: "Incendie criminel à l'orphelinat",
        level: "10",
        tips: [
          'À <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button>, nettoyez l\'orphelinat puis positionnez-vous à l’hôpital en attendant la cinématique.',
        ],
      },
      "step-114": {
        name: "La commandante",
        level: "10",
        tips: [
          'Au <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button>, faites l\'instance. Si vous en avez les moyens, donnez de la rapidité aux PNJ.',
        ],
      },
    },
  },
  "chapitre-4": {
    name: "Chapitre 4",
    steps: {
      "step-129": {
        name: "Voix du passé",
        level: "20",
        tips: ["Sortez de l'instance et entrez dans la suivante. Terminez-la."],
      },
      "step-130": {
        name: "Le Manteau rapiécé",
        level: "20",
        tips: [
          'À partir de la <copy-button id="copy-button" target-text="[&BPEAAAA=]">%%pdp%% Garnison</copy-button>, allez à l\'est. Nettoyez l\'instance.',
          'Au <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button>. Choisissez <strong>"L\'idée de tendre un piège au Blanc-Manteau me plaît bien".</strong>',
        ],
      },
      "step-131": {
        name: "L'aiguillon",
        level: "20",
        tips: [
          'Depuis la <copy-button id="copy-button" target-text="[&BPEAAAA=]">%%pdp%% Garnison</copy-button>, allez aux Collines de Kessex en passant par le sud. Profitez-en pour déverrouiller le <copy-button id="copy-button" target-text="[&BPwAAAA=]">%%pdp%% Marais</copy-button>.',
          '<strong>Débloquez</strong> <copy-button id="copy-button" target-text="[&BAgAAAA=]">%%pdp%% Delania</copy-button> avant d\'entrer dans l\'instance.',
        ],
      },
      "step-133": {
        name: "Les cendres du passé",
        level: "20",
        tips: [
          "Sortez de l'instance précédente et allez au sud, vers l'instance suivante.",
          '<strong>Débloquez</strong> <copy-button id="copy-button" target-text="[&BBEAAAA=]">%%pdp%% Sombreplaie</copy-button> avant d\'entrer dans l\'instance.',
          "Courez et allez dans la grotte près des tombes pour faire apparaitre la grosse araignée. Tuez-la.",
          'Rendez-vous au <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button>.',
        ],
      },
      "step-140": {
        name: "Les Ordres de la Tyrie",
        level: "30",
        tips: [
          'Depuis <copy-button id="copy-button" target-text="[&BBEAAAA=]">%%pdp%% Sombreplaie</copy-button>, allez au point de rendez-vous, en <strong>débloquant</strong> <copy-button id="copy-button" target-text="[&BBMAAAA=]">%%pdp%% Overlac</copy-button> en chemin.',
          "Choisissez le <strong>Prieuré de Durmand&nbsp;: Josir l'érudit</strong> puis sortez de l'instance.",
        ],
      },
      "step-142": {
        name: "Mortus Virge",
        level: "30",
        tips: [
          "Secourez les enfants, courez sans vous arrêter (Josir doit être prêt de vous).",
          'À <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button>, choisissez <strong>l\'Ordre des soupirs : Agent Ihan.</strong>',
        ],
      },
      "step-145": {
        name: "Pister le Séraphin",
        level: "30",
        tips: [
          'À <copy-button id="copy-button" target-text="[&BBMAAAA=]">%%pdp%% Overlac</copy-button>, parlez au PNJ.',
          'À <copy-button id="copy-button" target-text="[&BAgAAAA=]">%%pdp%% Delania</copy-button>, faites l\'instance.',
          'À <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button>, choisissez le <strong>Prieuré de Durmand&nbsp;: Josir l\'érudit.</strong>',
        ],
      },
      "step-147": {
        name: "L'orateur des morts",
        level: "30",
        tips: [
          'À partir du <copy-button id="copy-button" target-text="[&BPwAAAA=]">%%pdp%% Marais</copy-button>, partez au nord-est pour les champs de Gendarran et faites l\'instance.',
          'À <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button>, choisissez <strong>l\'Ordre des veilleurs : Croisée Hiroki.</strong>',
        ],
      },
      "step-150": {
        name: "L'attaque de Kellach",
        level: "30",
        tips: [
          'Au palais <copy-button id="copy-button" target-text="[&BCkDAAA=]">%%pdp%% Palais</copy-button>, concentrez-vous sur le Caporal Kellach.',
        ],
      },
      "step-358": {
        name: "Mise en scène",
        level: "40",
        tips: [
          "Sortez de l'instance précédente, prenez le portail asura vers l'Arche du Lion et faites l'instance.",
        ],
      },
    },
  },
  "chapitre-6": {
    name: "Chapitre 6",
    steps: {
      "step-248": {
        name: "Une paix fragile",
        level: "40",
        tips: [
          '<strong>Débloquez le</strong> <copy-button id="copy-button" target-text="[&BBAEAAA=]">%%pdp%% Forum</copy-button> et faites l\'instance puis sortez.',
          'Allez à <copy-button id="copy-button" target-text="[&BC4DAAA=]">%%pdp%% Salma</copy-button> pour l\'instance suivante. Occupez-vous seulement des charrs qui sont dans les zones à capturer.',
        ],
      },
      "step-249": {
        name: "Instinct de tueur",
        level: "40",
        tips: [
          "Passez le portail devant vous, utilisez la plateforme de profection à la sortie de la ville et faites l'instance : tuez les charrs endormis puis aidez Forgal.",
        ],
      },
      "step-250": {
        name: "Le messager n'y est pour rien",
        level: "40",
        tips: [
          "Entrez dans l'instance. Restez avec le Sergent pour qu'elle avance. En chemin, ranimez les aliés morts sauf le dernier.",
          "Choisissez <strong>l'Ambassadeur Fracacier,</strong> passez à l'attaque.",
        ],
      },
      "step-252": {
        name: "Siège du questeur",
        level: "40",
        tips: [
          "Ignorez les ennemis et rendez-vous à votre objectif, tapez les deux canons, tuez Ajax et ses sbires et sortez de l'instance.",
          'Retournez au <copy-button id="copy-button" target-text="[&BBAEAAA=]">%%pdp%% Forum</copy-button> pour vous rendre aux Champs de Gendarran et débloquez le <copy-button id="copy-button" target-text="[&BJIBAAA=]">%%pdp%% Fort</copy-button>.',
          "Dans l'instance, auprès de Forgal choisissez <strong>\"J'ai toujours nourri une certaine curiosité envers les skritts\"</strong>, puis <strong>\"J'ai choisi d'aider les skritts\".</strong>",
        ],
      },
      "step-278": {
        name: "Rat-Tastrophe",
        level: "50",
        tips: [
          'En chemin, débloquez le <copy-button id="copy-button" target-text="[&BKcAAAA=]">%%pdp%% Plateau</copy-button>.',
          'À la fin, choisissez <strong>"Je vais aller retrouver vos amis".</strong>',
        ],
      },
      "step-279": {
        name: "L'élevage",
        level: "50",
        tips: [
          'Au <copy-button id="copy-button" target-text="[&BKcAAAA=]">%%pdp%% Plateau</copy-button>, utilisez la plateforme de projection.',
          "Dans l'instance, allez chercher les skritts en passant les ennemis, sauf des destructeurs à la fin.",
          'Rendez-vous à <copy-button id="copy-button" target-text="[&BLIAAAA=]">%%pdp%% Arca</copy-button>.',
        ],
      },
      "step-281": {
        name: "Explosion imminente",
        level: "50",
        tips: [
          "Quand les harpies apparaissent, tuez-les puis retournez au début de l'instance pour tuer les deux autres destructeurs et faire apparaître la reine.",
        ],
      },
      "step-999": {
        name: "Une arme peut en cacher une autre",
        level: "999",
        tips: [
          'Rendez-vous au <copy-button id="copy-button" target-text="[&BJIBAAA=]">%%pdp%% Fort</copy-button>.',
          'Au <copy-button id="copy-button" target-text="[&BBAEAAA=]">%%pdp%% Forum</copy-button>, entrez dans l\'instance, passez tous les ennemis et allez directement aux trépassés à tuer. <span style="color: red;">Attention&nbsp;: combat aquatique !</span>',
          'Allez à <copy-button id="copy-button" target-text="[&BDAEAAA=]">%%pdp%% Fort Marrin</copy-button>, pour vous rendez à l\'Île de la griffe',
          "Suivez les instructions et <strong>ne tuez que les ennemis qui nécessitent de l'être.</strong>",
        ],
      },
    },
  },
};

function iconReplace(str) {
  str = str.replace(
    /%%pdp%%/g,
    '<img alt="Point de passage" height="20" src="/medias/images/waypoint-map-icon.png" width="20">'
  );
  return str;
}

function load_current_character() {
  var key = localStorage.getItem("farm_cles_api_key");
  var current = localStorage.getItem("farm_cles_character");

  $("[data-farm-cles] .character").html("<p>Chargement en cours...</p>");
  $("[data-farm-cles] .step").removeClass("done");

  console.log("load_current_character()");

  // https://api.guildwars2.com/v2/characters/Loki%20Tsune/core?access_token=BECC9FE0-FB9F-0C46-81DB-F864E9216DD1E5B15E0A-FDB9-490C-B92C-F75D754F98C4

  if (key) {
    if (!current) {
      alert("Merci de choisir un personnage.");
    }

    $.getJSON(
      "https://api.guildwars2.com/v2/characters/" +
        current +
        "/core?access_token=" +
        key,
      function (char) {
        $("[data-farm-cles] .character").html(
          "<p>chargement du personnage en cours...</p>"
        );

        if (char.race !== "Human") {
          $("[data-farm-cles] .character").html(
            "<h2>" +
              char.name +
              '</h2><p style="color:red;"><strong>Désolé, ton personnage n\'est pas un ou une humaine...</strong></p>'
          );
        } else {
          $("[data-farm-cles] .character").html(
            "<h2>" +
              char.name +
              "</h2><p>" +
              char.profession +
              " " +
              char.race +
              " de niveau " +
              char.level +
              ". Né le " +
              char.created +
              " et mort " +
              char.deaths +
              " fois.</p>"
          );

          $("[data-farm-cles] .chapters .loading").html(
            "<p>Chargement de l'avancement du personnage...</p>"
          );

          $.getJSON(
            "https://api.guildwars2.com/v2/characters/" +
              current +
              "/quests?access_token=" +
              key,
            function (quests) {
              $("[data-farm-cles] .chapters .loading").html("");

              $.each(quests, function (k, quest) {
                $("[data-farm-cles] .step-" + quest).addClass("done");
                $("[data-farm-cles] .step-" + quest)
                  .prev(".step")
                  .addClass("done");
              });
            }
          );

          $("[data-farm-cles] .character").append(
            '<div class="backstory"><p>Chargement des choix en cours...</p></div>'
          );

          $.getJSON(
            "https://api.guildwars2.com/v2/characters/" +
              current +
              "/backstory?access_token=" +
              key,
            function (story) {
              console.log("story", story.backstory.join(","));

              if (story) {
                var ids = story.backstory.join(",");
                $("[data-farm-cles] .character .backstory p").html(
                  "Chargement de la liste de vos choix..."
                );

                $.getJSON(
                  "https://api.guildwars2.com/v2/backstory/answers?ids=" +
                    ids +
                    "&lang=fr",
                  function (answers) {
                    var myStory = [];

                    $.each(answers, function (k, answer) {
                      myStory.push(answer.title);
                    });

                    $("[data-farm-cles] .character .backstory p").html(
                      "<strong>Vos choix&nbsp;:</strong> " +
                        myStory.join(", ") +
                        "."
                    );
                  }
                );
              } else {
                $("[data-farm-cles] .character .backstory p").html(
                  '<span style="color:red;">Impossible de charger les détails de votre histoire...</span>'
                );
              }
            }
          );
        }
      }
    );
  } else {
    alert("Merci de renseigner une clé API.");
  }
}

function load_characters() {
  var $farm_cles_api_key = $("[data-farm-cles] input#farm_cles_api_key");
  if ($farm_cles_api_key.val().length > 0) {
    $.getJSON(
      "https://api.guildwars2.com/v2/characters?access_token=" +
        $farm_cles_api_key.val(),
      function (data) {
        var characters = [];
        var current = localStorage.getItem("farm_cles_character");

        if (!current || data.indexOf(current) == -1) {
          characters.push(
            '<option value="" selected disabled>-- Choisissez un personnage --</option>'
          );
        } else {
          characters.push(
            '<option value="" disabled>-- Choisissez un personnage --</option>'
          );
        }

        $.each(data, function (i, c) {
          if (current === c) {
            characters.push(
              '<option value="' + c + '" selected>' + c + "</option>"
            );
          } else {
            characters.push('<option value="' + c + '">' + c + "</option>");
          }
        });

        if (characters) {
          $("[data-farm-cles] select#farm_cles_characters").html(
            characters.join("")
          );
        }

        if (
          localStorage.getItem("farm_cles_api_key") !== $farm_cles_api_key.val()
        ) {
          localStorage.setItem("farm_cles_api_key", $farm_cles_api_key.val());
        }
      }
    ).fail(function (e) {
      var characters_error_msg = e.responseJSON.text;
      switch (characters_error_msg) {
        case "Invalid access token":
          alert("Clé API invalide");
          $farm_cles_api_key.val("").focus();
          break;

        case "requires scope progression":
          alert('Vous devez utiliser une clé avec un accès à "progression".');
          $farm_cles_api_key.val("").focus();
          break;
      }
    });
  } else {
    alert("Merci de renseigner une clé API.");
    $farm_cles_api_key.focus();
  }
}

function save_character() {
  var $farm_cles_api_key = $("[data-farm-cles] input#farm_cles_api_key");
  var $farm_cles_characters = $("[data-farm-cles] select#farm_cles_characters");

  if ($farm_cles_api_key.val().length > 0) {
    if ($farm_cles_characters.val()) {
      localStorage.setItem("farm_cles_character", $farm_cles_characters.val());
      load_current_character();
    } else {
      alert("Merci de choisir un personnage.");
    }
  } else {
    alert("Merci de renseigner une clé API.");
    $farm_cles_api_key.focus();
  }
}

function _init_farm_cles() {
  var $farmCles = $("#main").find("div[data-farm-cles]");

  if ($farmCles.length > 0) {
    var current = localStorage.getItem("farm_cles_character");

    $("#main [data-farm-cles]").each(function () {
      var html = [];

      html.push(
        '<div class="form"><p><label><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "characters" et "progression") et collez-la dans le champ ci-dessous pour suivre votre progression.</label><input type="text" id="farm_cles_api_key" placeholder="Copiez votre clé puis validez" class="input-block-level" /><button id="farm_cles_load" class="btn btn-primary">Charger mes personnages</button></p><p><label>Mes personnages</label><select id="farm_cles_characters"><option value="" selected disabled>Indiquez une clé API</option></select><button id="farm_cles_save" class="btn btn-primary">Enregistrer</button></p></div>'
      );

      if (current) {
        html.push('<div class="character"></div>');
        load_current_character();
      }

      html.push('<div class="chapters"><div class="loading"></div>');

      $.each(_farm_cles_chapters, function (c, chapter) {
        html.push(
          '<div class="chapter ' + c + '"><h3>' + chapter.name + "</h3>"
        );

        $.each(chapter.steps, function (id, step) {
          html.push(
            '<div class="step ' +
              id +
              '"><h4><img src="/medias/images/guild-wars-2-306444467.png" />' +
              step.name +
              " <small>(" +
              step.level +
              "+)</small></h4><ul>"
          );

          $.each(step.tips, function (t, tip) {
            html.push("<li>" + iconReplace(tip) + "</li>");
          });

          html.push("</ul></div><!-- .step." + id + " -->");
        });

        html.push("</div><!-- ." + c + " -->");
        // console.log(cat, category);
      });

      html.push("</div><! -- .chapters -->");

      var content = html.join("");
      $farmCles.html(content);

      var farm_cles_api_key = localStorage.getItem("farm_cles_api_key");

      if (farm_cles_api_key) {
        $("[data-farm-cles] input#farm_cles_api_key").val(farm_cles_api_key);
        load_characters();
      }
    });

    $(document).on(
      "click",
      "[data-farm-cles] button#farm_cles_load",
      function () {
        load_characters();
      }
    );

    $(document).on(
      "click",
      "[data-farm-cles] button#farm_cles_save",
      function () {
        save_character();
      }
    );
  }
}

$(document).ready(function () {
  _init_farm_cles();
});
