/**
 * Penser à mettre les heures de spawns en UTC ;)
 */

var timers_worldboss_data = [
  {
    id: "Gol",
    code: "inquest_golem_mark_ii",
    name: "Inquest Golem Mark II",
    waypoint: "[&amp;BNQCAAA=]",
    spawns: [
      "23:00",
      "02:00",
      "05:00",
      "08:00",
      "11:00",
      "14:00",
      "17:00",
      "20:00",
    ],
    rewards: {
      items: "1",
      dragonite: "15-25",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/golem-marque-ii.html",
  },
  {
    id: "Gui",
    code: "great_jungle_wurm",
    name: "Great Jungle Wurm",
    waypoint: "[&amp;BEEFAAA=]",
    spawns: [
      "23:15",
      "01:15",
      "03:15",
      "05:15",
      "07:15",
      "09:15",
      "11:15",
      "13:15",
      "15:15",
      "17:15",
      "19:15",
      "21:15",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
    },
    link: "/en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
  },
  {
    id: "Jor",
    code: "claw_of_jormag",
    name: "Claw of Jormag",
    waypoint: "[&amp;BHoCAAA=]",
    spawns: [
      "23:30",
      "02:30",
      "05:30",
      "08:30",
      "11:30",
      "14:30",
      "17:30",
      "20:30",
    ],
    rewards: {
      items: "1",
      dragonite: "15-25",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/griffe-de-jormag.html",
  },
  {
    id: "Beh",
    code: "shadow_behemoth",
    name: "Shadow Behemoth",
    waypoint: "[&amp;BPwAAAA=]",
    spawns: [
      "23:45",
      "01:45",
      "03:45",
      "05:45",
      "07:45",
      "09:45",
      "11:45",
      "13:45",
      "15:45",
      "17:45",
      "19:45",
      "21:45",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
    },
    link: "/en/pages/expeditions/world-boss/behemoth-des-ombres.html",
  },
  {
    id: "Teq",
    code: "tequatl_the_sunless",
    name: "Tequatl the Sunless",
    waypoint: "[&amp;BNABAAA=]",
    spawns: ["23:55", "02:55", "06:55", "11:25", "18:55"],
    rewards: {
      items: "2",
      dragonite: "20",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
  },
  {
    id: "Teq",
    code: "tequatl_the_sunless",
    name: "Tequatl the Sunless",
    waypoint: "[&amp;BNABAAA=]",
    spawns: ["15:55"],
    rewards: {
      items: "2",
      dragonite: "20",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
  },
  {
    id: "Tai",
    code: "admiral_taidha_covington",
    name: "Admiral Taidha Covington",
    waypoint: "[&amp;BKgBAAA=]",
    spawns: [
      "00:00",
      "03:00",
      "06:00",
      "09:00",
      "12:00",
      "15:00",
      "18:00",
      "21:00",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
    },
    link: "/en/pages/expeditions/world-boss/taidha-covington.html",
  },
  {
    id: "Cha",
    code: "svanir_shaman_chief",
    name: "Svanir Shaman Chief",
    waypoint: "[&amp;BH4BAAA=]",
    spawns: [
      "00:15",
      "02:15",
      "04:15",
      "06:15",
      "08:15",
      "10:15",
      "12:15",
      "14:15",
      "16:15",
      "18:15",
      "20:15",
      "22:15",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
    },
    link: "/en/pages/expeditions/world-boss/gouffre-gele.html",
  },
  {
    id: "Meg",
    code: "megadestroyer",
    name: "Megadestroyer",
    waypoint: "[&amp;BM0CAAA=]",
    spawns: [
      "00:30",
      "03:30",
      "06:30",
      "09:30",
      "12:30",
      "15:30",
      "18:30",
      "21:30",
    ],
    rewards: {
      items: "1",
    },
    link: "/en/pages/expeditions/world-boss/le-megadestructeur.html",
  },
  {
    id: "Ele",
    code: "fire_elemental",
    name: "Fire Elemental",
    waypoint: "[&amp;BEYAAAA=]",
    spawns: [
      "00:45",
      "02:45",
      "04:45",
      "06:45",
      "08:45",
      "10:45",
      "12:45",
      "14:45",
      "16:45",
      "18:45",
      "20:45",
      "22:45",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
  },
  {
    id: "Gra",
    code: "triple_trouble_wurm",
    name: "Triple Trouble Wurm",
    waypoint: "[&amp;BKoBAAA=]",
    spawns: ["00:55", "03:55", "07:55", "12:25", "16:55", "19:55"],
    rewards: {
      items: "2",
      dragonite: "40",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/triple-terreur/",
  },
  {
    id: "Des",
    code: "the_shatterer",
    name: "The Shatterer",
    waypoint: "[&amp;BE4DAAA=]",
    spawns: [
      "01:00",
      "04:00",
      "07:00",
      "10:00",
      "13:00",
      "16:00",
      "19:00",
      "22:00",
    ],
    rewards: {
      items: "1",
      dragonite: "15-25",
    },
    link: "/en/pages/expeditions/world-boss/le-destructeur.html",
  },
  {
    id: "Ulg",
    code: "modniir_ulgoth",
    name: "Modniir Ulgoth",
    waypoint: "[&amp;BLEAAAA=]",
    spawns: [
      "01:30",
      "04:30",
      "07:30",
      "10:30",
      "13:30",
      "16:30",
      "19:30",
      "22:30",
    ],
    rewards: {
      items: "1",
      dragonite: "3-5",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
  },
  {
    id: "Kar",
    code: "karka_queen",
    name: "Karka Queen",
    waypoint: "[&amp;BNcGAAA=]",
    spawns: ["01:55", "05:55", "10:25", "14:55", "17:55", "22:55"],
    rewards: {
      items: "2",
      dragonite: "30",
      chests: "2",
    },
    link: "/en/pages/expeditions/world-boss/reine-karka.html",
  },
  // {
  //   id: '',
  //   name: '',
  //   waypoint: '',
  //   spawns: [],
  //   rewards: {
  //     items: '',
  //     dragonite: '',
  //     chests: ''
  //   },
  //   link: ''
  // },
];

/*
    DO NOT EDIT AFTER THIS LINE !!
 */

function twb_highlight_row(idPreviousRow) {
  var date = new Date();
  var h = date.getUTCHours();
  var m = date.getUTCMinutes();

  if (m < 15) {
    m = "00";
  } else if (m < 30) {
    m = "15";
  } else if (m < 45) {
    m = "30";
  } else {
    m = "45";
  }

  if (h < 10) {
    h = "0" + h;
  }

  var id = h + "" + m,
    $table = $("table#wbTable");

  if (idPreviousRow == null || idPreviousRow != id) {
    var $tr = $table.find("tr#" + id),
      rowIndex = $tr.index();

    $("table#wbTable tr").removeClass("current").removeClass("next");

    $tr.addClass("current");
    $tr.next().addClass("next");

    for (var i = 0; i < rowIndex; i++) {
      var nodeToShift = $table.find("tr").get(1);
      nodeToShift.remove();
      $table.append(nodeToShift);
    }
  }

  setTimeout('twb_highlight_row("' + id + '");', "1000");
  return true;
}

function twb_init_checkbox() {
  var key = "LBM_WB_SAVED",
    now = new Date().toISOString().substr(0, 10),
    saved = localStorage.getItem(key);

  if (saved) {
    var choices = saved.split("|");

    if (choices.indexOf(now) < 0) {
      localStorage.removeItem(key);
    } else {
      var types = choices;
      types.splice(0, 1);

      $.each(types, function (k, type) {
        $("table#wbTable a[id^=" + type + "]")
          .parents("tr")
          .addClass("done");
      });
    }
  }
}

function twb_save_checkbox(id) {
  var key = "LBM_WB_SAVED",
    now = new Date().toISOString().substr(0, 10),
    saved = localStorage.getItem(key),
    type = id.substring(0, 8);

  $("table#wbTable a[id^=" + type + "]")
    .parents("tr")
    .toggleClass("done");

  var checked = $("table#wbTable a#" + id)
    .parents("tr")
    .hasClass("done");

  if (saved) {
    var choices = saved.split("|");

    if (checked) {
      choices.push(type);
    } else {
      var found = choices.indexOf(type);
      if (found >= 0) {
        choices.splice(found, 1);
      }
    }
  } else {
    var choices = new Array();
    choices.push(now);
    choices.push(type);
  }

  var saved_choices = choices.join("|");
  localStorage.setItem(key, saved_choices);
}

function twb_countdown(i) {
  var object = $("table#wbTable tr td#cd" + i);

  var spawn = object.parents("tr").data("spawn");
  spawn = convert_to_local_time(spawn);

  if (object.parents("tr").index() !== 0) {
    var currentDate = new Date(),
      eventDate = new Date(),
      hours = spawn.split(":");

    eventDate.setHours(hours[0], hours[1], 0);

    if (eventDate < currentDate) {
      eventDate.setTime(eventDate.getTime() + 24 * 60 * 60 * 1000);
    }

    var hoursCD, minutesCD, secondsCD;
    var secondsToEvent = (eventDate.getTime() - currentDate.getTime()) / 1000;

    hoursCD = parseInt(secondsToEvent / 3600);
    secondsToEvent = secondsToEvent % 3600;
    minutesCD = parseInt(secondsToEvent / 60);
    secondsCD = parseInt(secondsToEvent % 60);

    object.html(
      spawn +
        " (dans " +
        (hoursCD > 0 ? hoursCD + "h " : "") +
        (minutesCD > 0 ? minutesCD + "min " : "") +
        secondsCD +
        "s)"
    );
  } else {
    object.html(spawn + " (en cours)");
  }

  setTimeout(twb_countdown, 1000, i);
}

function convert_to_local_time(time) {
  function pad(s) {
    return (s < 10 ? "0" : "") + s;
  }

  if (typeof time == "undefined") {
    return;
  }

  var time = time.split(":"),
    date = new Date();

  date.setUTCHours(time[0], time[1], 0, 0);

  return pad(date.getHours()) + ":" + pad(date.getMinutes());
}

function _init_timers_worldboss() {
  var $timersworldboss = $("#main").find("[data-timers-wb]");

  if ($timersworldboss.length > 0) {
    $("#main [data-timers-wb]").each(function () {
      var timersworldboss = $(this),
        inner = timersworldboss.html(),
        data = new Array();

      timersworldboss.html("Chargement en cours...");

      $.each(timers_worldboss_data, function (k, wb) {
        $.each(wb.spawns, function (i, b) {
          var uid = b.replace(":", "");

          ndata = {
            id: wb.id + uid,
            code: wb.code,
            name: wb.name,
            waypoint: wb.waypoint,
            start: uid,
            spawn: b,
            rewards: {
              items: wb.rewards.items,
              dragonite: wb.rewards.dragonite,
              chests: wb.rewards.chests,
            },
            link: wb.link,
          };

          data.push(ndata);
        });
      });

      dataSort = data.sort(function (a, b) {
        var x = a.start;
        var y = b.start;
        return x < y ? -1 : x > y ? 1 : 0;
      });

      var table =
        '<table id="wbTable"><thead><tr><th>&nbsp;</th><th>Waypoint</th><th>Timer</th><th colspan="3">Rewards</th><th>Done</th></tr></thead><tbody>';

      $.each(dataSort, function (k, wb) {
        var i = k + 1,
          items = wb.rewards.items
            ? '<td class="tar">' +
              wb.rewards.items +
              ' <img src="/medias/images/35px-tarnished-chain-armor.png?fx=r_16_16" width="16" height="16" alt="Rare item" /></td>'
            : '<td class="tac">&times;</td>',
          dragonite = wb.rewards.dragonite
            ? '<td class="tar">' +
              wb.rewards.dragonite +
              ' <img src="/medias/images/dragonite-ore.png?fx=r_16_16" width="16" height="16" alt="Dragonite Ore" /></td>'
            : '<td class="tac">&times;</td>',
          chests = wb.rewards.chests
            ? '<td class="tar">' +
              wb.rewards.chests +
              ' <img src="/medias/images/gilded-coffer.png?fx=r_16_16" width="16" height="16" alt="Champion Chest" /></td>'
            : '<td class="tac">&times;</td>',
          name = wb.name,
          code = wb.code;

        if (typeof wb.link !== "undefined" && wb.link.length > 0) {
          name = [
            '<a href="',
            wb.link,
            '" target="_blank">',
            wb.name,
            "</a>",
          ].join("");
        }

        table +=
          '<tr id="' +
          wb.start +
          '" data-spawn="' +
          wb.spawn +
          '" class="row-wb ' +
          code +
          '"><th>' +
          name +
          "</th>" +
          ' <td><copy-button id="copy-button" target-text="' +
          wb.waypoint +
          '">' +
          wb.waypoint +
          "</copy-button></td>" +
          ' <td id="cd' +
          i +
          '">' +
          wb.spawn +
          "</td>" +
          items +
          dragonite +
          chests +
          ' <td><a href="#!" class="done-check checkbox" id="check' +
          wb.id +
          '"></a></td>' +
          "</tr>";
      });

      table += "</tbody></table>";

      timersworldboss.html(table);

      twb_highlight_row();
      twb_init_checkbox();

      $(document).on("click", "table#wbTable a.checkbox", function (e) {
        e.preventDefault();
        var id = $(this).attr("id");
        twb_save_checkbox(id);
      });

      for (var i = 1; i <= 114; i++) {
        twb_countdown(i);
      }
    });
  }
}

$(document).ready(function () {
  _init_timers_worldboss();

  // get worldbosses achievements
  $.ajax({
    type: "GET",
    url:
      "https://api.guildwars2.com/v2/account/worldbosses?access_token=" +
      localStorage.getItem("achievements_api_key"),
  }).done(function (result) {
    $.each(result, function (index, value) {
      $(".row-wb." + value).addClass("done");
    });
  });
});
