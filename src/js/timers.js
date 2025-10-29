function getCurrentHour() {
  var startHour = new Date();
  startHour = Math.floor(startHour.getUTCHours() / 2) * 2;
  return startHour;
}

function isInPreviewMode() {
  return getCurrentHour() != currentHour;
}

function isWebPageInEnglish() {
  return document.URL.indexOf("/en/") >= 0;
}

var currentHour = getCurrentHour();
var pointerMoveIntervalId = null;

if (isWebPageInEnglish()) {
  /**
   * DONNÉES EN
   */

  var types = {
    wb: "Tyria - World Boss - Season 1",
    hot: "Heart of Thorns",
    s3: "Season 3",
    pof: "Path of Fire",
    s4: "Season 4",
    givre: "Icebrood Saga",
    eod: "End of Dragons",
    soto: "Secrets of the Obscure",
    jw: "Janthir Wilds",
    voe: "Visions of Eternity",
  };

  var voerae = {
    name: "Shipwreck Strand",
    link: "pages/extension/gw2-voe/rive-aux-epaves/",
    type: "voe",
    phases: [
      { duration: 40, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 20,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Hammerhart Rumble",
        chatlink: "[&BJEPAAA=]",
        link: "pages/extension/gw2-voe/rive-aux-epaves/wb-bagarre-des-cerf-marteau.html",
      },
      { duration: 60, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(170, 80, 130,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var voebe = {
    name: "Starlit Weald",
    link: "pages/extension/gw2-voe/bois-etoile/",
    type: "voe",
    phases: [
      {
        duration: 15,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Secrets of the Weald",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
      },
      { duration: 85, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 20,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Secrets of the Weald",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(153, 0, 84, 0.3)",
        name: "Secrets of the Weald",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
        class: "future",
      },
    ],
  };

  var jwbn = {
    name: "Bava Nisos",
    link: "pages/extension/gw2-jw/bava-nisos/",
    type: "jw",
    phases: [
      { duration: 80, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(39,52,111)",
        name: "A Titanic Voyage",
        chatlink: "[&BGEPAAA=]",
        link: "pages/extension/gw2-jw/syntri-de-janthir/metajw-un-voyage-titanesque.html",
      },
      { duration: 15, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(80,122,170,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var jwjs = {
    name: "Janthir Syntri",
    link: "pages/extension/gw2-jw/syntri-de-janthir/",
    type: "jw",
    phases: [
      { duration: 30, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(39,52,111)",
        name: "Of Mists and Monsters",
        chatlink: "[&BCoPAAA=]",
        link: "pages/extension/gw2-jw/syntri-de-janthir/metajw-brume-et-monstres.html",
        wb_key: "mists_and_monsters_titans",
        chest_img: "/medias/images/coffresyntrichoixduheros.png",
      },
      { duration: 65, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(80,122,170,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var sotoaoc = {
    name: "Skywatch Archipelago",
    link: "pages/extension/gw2-soto/archipel-de-l-observatoire-celeste/",
    type: "soto",
    phases: [
      { duration: 60, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(255,187,51)",
        name: "Unlocking the Wizard's Tower",
        chatlink: "[&BL4NAAA=]",
        link: "pages/extension/gw2-soto/archipel-de-l-observatoire-celeste/metasoto-deverrouiller-la-tour-du-sorcier.html",
        chest_key: "skywatch_archipelago_heros_choice_chest",
        chest_img: "/medias/images/coffrearchipelchoixduheros.png",
      },
      { duration: 35, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(255,216,140,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var sototds = {
    name: "Wizard's Tower",
    link: "pages/extension/gw2-soto/la-tour-du-sorcier/",
    type: "soto",
    phases: [
      {
        duration: 20,
        bgcolor: "rgb(255,187,51)",
        name: "Fly by Night",
        chatlink: "[&BLUNAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      { duration: 40, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 40,
        bgcolor: "rgb(255,187,51)",
        name: "Target Practice",
        chatlink: "[&BB8OAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 15,
        bgcolor: "rgb(255,187,51)",
        name: "Target Practice & Fly by Night",
        chatlink: "[&BLUNAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 5,
        bgcolor: "rgb(255,187,51)",
        name: "Fly",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 15,
        bgcolor: "rgba(255,187,51,0.3)",
        name: "Fly by Night",
        class: "future",
      },
    ],
  };

  var sotoa = {
    name: "Amnytas",
    link: "pages/extension/gw2-soto/amnytas/",
    type: "soto",
    phases: [
      {
        duration: 25,
        bgcolor: "rgb(255,187,51)",
        name: "Defense of Amnytas",
        chatlink: "[&BDQOAAA=]",
        link: "pages/extension/gw2-soto/amnytas/metasoto-la-defense-d-amnytas.html",
        chest_key: "amnytas_heros_choice_chest",
        chest_img: "/medias/images/coffreamnitaschoixduheros.png",
      },
      { duration: 95, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(255,187,51,0.3)",
        name: "Defense of Amnytas",
        class: "future",
      },
    ],
  };

  var soton = {
    name: "Inner Nayos",
    link: "pages/extension/gw2-soto/nayos-interieur/",
    type: "soto",
    mode: "notimer",
    phases: [
      {
        duration: 25,
        bgcolor: "rgb(127,100,158)",
        name: "The Road to Heitor (No timer, Complete 20 events, ∞)",
        chatlink: "[&BGYOAAA=]",
        link: "pages/extension/gw2-soto/nayos-interieur/metasoto-chemin-vers-heitor.html",
        chest_key: "inner_nayos_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 25,
        bgcolor: "rgb(90,33,44)",
        name: "The Fangs That Gnash (No timer, Need The Road to Heitor completed)",
        chatlink: "[&BHYOAAA=]",
        link: "pages/extension/gw2-soto/environs-de-nyedra/metasoto-les-crocs-qui-grincent.html",
        chest_key: "inner_nayos_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 70,
        bgcolor: "rgb(127,34,21)",
        name: "Into the Spider's Lair (No timer, Need The Fangs That Gnash completed)",
        chatlink: "[&BHYOAAA=]",
        link: "pages/extension/gw2-soto/nayos-interieur-citadelle-de-zakiros/metasoto-dans-l-antre-de-l-araignee.html",
        chest_key: "citadel_of_zakiros_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(127,100,158,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var vanillas1cm = {
    name: "Gendarran Fields - Clockwork Chaos",
    link: "pages/succes/chroniques/s1/",
    type: "wb",
    phases: [
      { duration: 60, bgcolor: "rgb(64,52,56)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(148,124,161)",
        name: "Clockwork Invasion",
        chatlink: "[&BI8BAAA=]",
        link: "pages/succes/chroniques/s1/chaos-mecanique.html#explo",
      },
      { duration: 45, bgcolor: "rgb(64,52,56)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(64,52,56,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodpds = {
    name: "Seitung province",
    link: "pages/extension/gw2-eod/province-de-seitung/",
    type: "eod",
    phases: [
      { duration: 90, bgcolor: "rgb(236, 185, 219)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(180, 132, 164)",
        name: "Aetherblade assault",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(180, 132, 164)",
        name: "Boss",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html#renyak",
        chest_key: "seitung_province_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(236, 185, 219,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodnk = {
    name: "New Kaineng City",
    link: "pages/extension/gw2-eod/neo-kaineng/",
    type: "eod",
    phases: [
      {
        duration: 30,
        bgcolor: "rgb(141, 132, 72)",
        name: "Kaineng Blackout",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        chest_key: "new_kaineng_city_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      { duration: 90, bgcolor: "rgb(196, 185, 122)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(141, 132, 72, 0.3)",
        name: "Kaineng Blackout",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        class: "future",
      },
    ],
  };

  var eodtse = {
    name: "The Echovald wilds",
    link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/",
    type: "eod",
    phases: [
      { duration: 30, bgcolor: "rgb(116, 154, 118)", name: "" },
      {
        duration: 35,
        bgcolor: "rgb(103, 210, 97)",
        name: "Gang war",
        chatlink: "[&BMwMAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-guerre-des-gangs.html",
        chest_key: "echovald_wilds_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      { duration: 35, bgcolor: "rgb(116, 154, 118)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(77, 158, 74)",
        name: "Aspenwood",
        chatlink: "[&BNQMAAA=][&BDkNAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-assaut-du-fort-trembleforet.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(116, 154, 118, 0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodtrdr = {
    name: "Dragon's End",
    link: "pages/extension/gw2-eod/trepas-du-dragon/",
    type: "eod",
    phases: [
      { duration: 5, bgcolor: "rgb(0, 149, 170)", name: "Prep." },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225)",
        name: "Jade Maw",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
      },
      {
        duration: 32,
        bgcolor: "rgb(0, 149, 170)",
        name: "Preparation",
        chatlink: "[&BKIMAAA=]",
      },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225)",
        name: "Jade Maw",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
      },
      { duration: 7, bgcolor: "rgb(0, 149, 170)", name: "Prep." },
      {
        duration: 60,
        bgcolor: "rgb(72, 209, 204)",
        name: "The Battle for the Jade Sea",
        chatlink: "[&BKAMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-bataille-de-la-mer-de-jade.html",
        chest_key: "dragons_end_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 5,
        bgcolor: "rgba(0, 149, 170, 0.3)",
        name: "Prep.",
        class: "future",
      },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225, 0.3)",
        name: "Jade Maw",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
        class: "future",
      },
      {
        duration: 2,
        bgcolor: "rgb(0, 149, 170, 0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodfg = {
    name: "Gyala delve",
    link: "pages/extension/gw2-eod/fosse-de-gyala/",
    type: "eod",
    mode: "notimer",
    phases: [
      {
        duration: 120,
        bgcolor: "rgb(42,147,47)",
        name: "The Jade Crisis (No timer,∞)",
        chatlink: "[&BKoNAAA=]",
        link: "pages/extension/gw2-eod/fosse-de-gyala/fosse-de-gyala-meta-evenement.html",
        chest_key: "gyala_delve_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(42,147,47,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodndc = {
    name: "Day and Night - Cantha",
    link: "",
    type: "eod",
    phases: [
      { duration: 35, bgcolor: "#1998B6", name: "Night" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #1998B6, #BFEFFF )",
        name: "Dawn",
      },
      { duration: 55, bgcolor: "#BFEFFF", name: "Day" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #BFEFFF, #1998B6 )",
        name: "Dusk",
      },
      { duration: 20, bgcolor: "#1998B6", name: "Night" },
      {
        duration: 15,
        bgcolor: "rgba(25,152,182,0.3)",
        name: "Night",
        class: "future",
      },
    ],
  };

  var odn2 = {
    name: "Eye of the North",
    link: "en/pages/succes/chroniques/s1/",
    type: "wb",
    phases: [
      {
        duration: 20,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "The twisted marionette",
        chatlink: "[&BAkMAAA=]",
        link: "en/pages/succes/histoires-annexes/la-marionnette-detraquee/la-marionnette-detraquee.html",
      },
      {
        duration: 10,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "The Battle For Lion's Arch",
        chatlink: "[&BOMAAAA=]",
        link: "en/pages/succes/chroniques/s1/la-bataille-pour-l-arche-du-lion.html",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 30,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "The Tower of Nightmares",
        chatlink: "[&BAYAAAA=]",
        link: "en/pages/succes/chroniques/s1/tour-des-cauchemars.html",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.3), rgba(210,90,172,0.3))",
        name: "The twisted marionette",
        chatlink: "[&BAkMAAA=]",
        link: "en/pages/succes/histoires-annexes/la-marionnette-detraquee/la-marionnette-detraquee.html",
        class: "future",
      },
    ],
  };

  var odn = {
    name: "Eye of the North - Champion",
    link: "en/pages/extension/gw2-pof/l-epopee-du-givre/visions-du-passe/l-acier-et-le-feu/oeil-du-nord/",
    type: "givre",
    phases: [
      {
        duration: 60,
        bgcolor: "linear-gradient(rgba(255,85,23,0.7), rgba(32,166,208,0.7))",
        name: "",
      },
      {
        duration: 25,
        bgcolor: "linear-gradient(#ff5517, #20a6d0)",
        name: "Dragonstorm",
        chatlink: "[&BAkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/champions/tempete-de-dragon.html",
      },
      {
        duration: 35,
        bgcolor: "linear-gradient(rgba(255,85,23,0.7), rgba(32,166,208,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(255,85,23,0.3), rgba(32,166,208,0.3))",
        name: "",
        class: "future",
      },
    ],
  };

  var fdb = {
    name: "Bjora Marches",
    link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/",
    type: "givre",
    phases: [
      {
        duration: 20,
        bgcolor: "rgb(129,247,243)",
        name: "Storms of Winter",
        chatlink: "[&BCAMAAA=][&BCgMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/murmure-dans-la-nuit/metapof-tempetes-hivernales.html",
      },
      { duration: 45, bgcolor: "rgb(169,226,243)", name: "" },
      {
        duration: 35,
        bgcolor: "rgb(8,138,133)",
        name: "Drakkar",
        chatlink: "[&BDkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/une-ombre-dans-la-glace/drakkar.html",
        wb_key: "drakkar",
        chest_img: "/medias/images/coffre-1.png",
      },
      { duration: 5, bgcolor: "rgb(169,226,243)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(129,247,243)",
        name: "Storms of Winter",
        chatlink: "[&BCAMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/murmure-dans-la-nuit/metapof-tempetes-hivernales.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(129,247,243,0.3)",
        name: "",
        chatlink: "",
        link: "",
        class: "future",
      },
    ],
  };

  var cku = {
    name: "Grothmar Valley - Vault of the Khan-Ur",
    link: "en/pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/",
    type: "givre",
    phases: [
      { duration: 10, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(142,81,24)",
        name: "Ceremony of the Sacred Flame (Flame Legion Key)",
        chatlink: "[&BBsMAAA=][&BAcMAAA=][&BB0MAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#effigie",
      },
      { duration: 13, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(59,72,91)",
        name: "Doomlore Shrine (Ash Legion Key)",
        chatlink: "[&BA4MAAA=][&BAUMAAA=][&BAEMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#sanctuaire",
      },
      { duration: 7, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 18,
        bgcolor: "rgb(169,51,21)",
        name: "Ooze Pit (Blood Legion Key)",
        chatlink: "[&BPgLAAA=][&BP0LAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#fosse",
      },
      { duration: 17, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(91,62,86)",
        name: "Metal Concert (Iron Legion Key)",
        chatlink: "[&BPgLAAA=][&BBkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#concert",
      },
      { duration: 5, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 10,
        bgcolor: "rgba(67,46,19,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(142,81,24,0.3)",
        name: "Ceremony",
        class: "future",
      },
    ],
  };
  var pa = {
    name: "Amalgamated Gemstone",
    link: "en/pages/guides/la-forge-mystique/la-forge-mystique-autres-equipements.html#pierre",
    phases: [
      { duration: 5, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(41,128,185)",
        name: "Casino Blitz",
        chatlink: "[&BLsKAAA=]",
        link: "en/pages/extension/gw2-pof/oasis-de-cristal/metapof-casino-express.html",
        chest_key: "crystal_oasis_heros_choice_chest",
        chest_img: "/medias/images/coffreoasischoixduheros.png",
      },
      { duration: 5, bgcolor: "#ffbdbd", name: "Prep" },
      {
        duration: 20,
        bgcolor: "#f99",
        name: "Chak Gerent",
        chatlink: "[&BPUHAAA=]",
        link: "en/pages/extension/gw2-hot/profondeurs-verdoyantes/le-regent-chak.html",
        chest_key: "tangled_depths_heros_choice_chest",
        chest_img: "/medias/images/coffrebprofchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(73,34,88)",
        name: "Forged with Fire",
        chatlink: "[&BEoKAAA=]",
        link: "en/pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      {
        duration: 10,
        bgcolor: "#EAB700",
        name: "Octovine",
        chatlink: "[&BMYHAAA=]",
        link: "en/pages/extension/gw2-hot/bassin-aurique/bassin-aurique-guide.html",
        chest_key: "auric_basin_heros_choice_chest",
        chest_img: "/medias/images/coffrebassinchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Junundu Rising",
        chatlink: "[&BMEKAAA=]",
        link: "en/pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Doppelganger",
        chatlink: "[&BFMKAAA=]",
        link: "en/pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
        chest_key: "elon_riverlands_heros_choice_chest",
        chest_img: "/medias/images/coffreelonchoixduheros.png",
      },
      {
        duration: 5,
        bgcolor: "rgba(61,86,110,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 10,
        bgcolor: "rgba(41,128,185,0.3)",
        name: "Casino",
        class: "future",
      },
    ],
  };
  var pa2 = {
    name: "Amalgamated Gemstone 2",
    link: "en/pages/guides/la-forge-mystique/la-forge-mystique-autres-equipements.html#pierre",
    phases: [
      {
        duration: 15,
        bgcolor: "rgb(141, 132, 72)",
        name: "Kaineng Blackout",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        chest_key: "new_kaineng_city_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "#6DAC2F",
        name: "Night Bosses",
        chest_key: "verdant_brink_heros_choice_chest",
        chest_img: "/medias/images/coffreoreeechoixduheros.png",
      },
      {
        duration: 30,
        bgcolor: "rgb(103, 210, 97)",
        name: "Gang war",
        chatlink: "[&BMwMAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-guerre-des-gangs.html",
        chest_key: "echovald_wilds_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 20,
        bgcolor: "linear-gradient(#ff5517, #20a6d0)",
        name: "Dragonstorm (ou Drakkar)",
        chatlink: "[&BAkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/champions/tempete-de-dragon.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(8,138,133)",
        name: "Drakkar",
        chatlink: "[&BDkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/une-ombre-dans-la-glace/drakkar.html",
        wb_key: "drakkar",
        chest_img: "/medias/images/coffre-1.png",
      },
      {
        duration: 20,
        bgcolor: "rgb(180, 132, 164)",
        name: "Aetherblade assault",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(180, 132, 164)",
        name: "Boss",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html#renyak",
        chest_key: "seitung_province_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(141, 132, 72, 0.3)",
        name: "Kaineng Blackout",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        class: "future",
      },
    ],
  };

  var vb = {
    name: "Verdant Brink",
    link: "en/pages/extension/gw2-hot/oree-d-emeraude/",
    type: "hot",
    phases: [
      { duration: 10, bgcolor: "#84C147", name: "" },
      {
        duration: 20,
        bgcolor: "#6DAC2F",
        name: "Night Bosses",
        chest_key: "verdant_brink_heros_choice_chest",
        chest_img: "/medias/images/coffreoreeechoixduheros.png",
      },
      { duration: 75, bgcolor: "#C4E2A5", name: "Day" },
      { duration: 15, bgcolor: "#84C147", name: "Night" },
      {
        duration: 10,
        bgcolor: "rgba(132,193,71,0.3)",
        name: "Night",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(109,172,47,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var ab = {
    name: "Auric Basin",
    link: "en/pages/extension/gw2-hot/bassin-aurique/",
    type: "hot",
    phases: [
      { duration: 45, bgcolor: "#FFE37F", name: "" },
      {
        duration: 15,
        bgcolor: "#FFD53D",
        name: "Challenges",
        chatlink: "[&BMYHAAA=]",
      },
      {
        duration: 20,
        bgcolor: "#EAB700",
        name: "Octovine",
        chatlink: "[&BMYHAAA=]",
        link: "en/pages/extension/gw2-hot/bassin-aurique/bassin-aurique-guide.html",
        chest_key: "auric_basin_heros_choice_chest",
        chest_img: "/medias/images/coffrebassinchoixduheros.png",
      },
      { duration: 10, bgcolor: "#FFF1C1", name: "Reset" },
      { duration: 30, bgcolor: "#FFE37F", name: "Pylons" },
      {
        duration: 15,
        bgcolor: "rgba(255,227,127,0.3)",
        name: "Pylons",
        class: "future",
      },
    ],
  };

  var td = {
    name: "Tangled Depths",
    link: "en/pages/extension/gw2-hot/profondeurs-verdoyantes/",
    type: "hot",
    phases: [
      { duration: 25, bgcolor: "#FFD7D7", name: "" },
      { duration: 5, bgcolor: "#ffbdbd", name: "Prep" },
      {
        duration: 20,
        bgcolor: "#f99",
        name: "Chak Gerent",
        chatlink: "[&BPUHAAA=]",
        link: "en/pages/extension/gw2-hot/profondeurs-verdoyantes/le-regent-chak.html",
        chest_key: "tangled_depths_heros_choice_chest",
        chest_img: "/medias/images/coffrebprofchoixduheros.png",
      },
      { duration: 70, bgcolor: "#FFD7D7", name: "Help the Outposts" },
      {
        duration: 15,
        bgcolor: "rgba(255,215,215,0.3)",
        name: "Help the Outposts",
        class: "future",
      },
    ],
  };

  var ds = {
    name: "Dragon's Stand",
    link: "en/pages/extension/gw2-hot/repli-du-dragon/",
    type: "hot",
    phases: [
      {
        duration: 90,
        bgcolor: "linear-gradient(90deg, #bfbbdd, #cfcce6)",
        name: "",
      },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #9f99cc, #afaad5)",
        name: "Start",
        chatlink: "[&BBAIAAA=]",
        link: "en/pages/extension/gw2-hot/repli-du-dragon/meta-la-bouche-de-mordremoth.html",
        chest_key: "dragons_stand_heros_choice_chest",
        chest_img: "/medias/images/coffrereplichoixduheros.png",
      },
      {
        duration: 15,
        bgcolor:
          "linear-gradient(90deg, rgba(175,170,213,0.3), rgba(191,187,221,0.3))",
        name: "",
        class: "future",
      },
    ],
  };

  var dt = {
    name: "Dry Top",
    link: "en/pages/mises-a-jour-passees/col-aride/",
    type: "wb",
    phases: [
      {
        duration: 40,
        bgcolor: "#FCFADC",
        name: "Crash Site",
        link: "en/pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 20,
        bgcolor: "#DED98A",
        name: "Sandstorm",
        link: "en/pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 40,
        bgcolor: "#FCFADC",
        name: "Crash Site",
        link: "en/pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 20,
        bgcolor: "#DED98A",
        name: "Sandstorm",
        link: "en/pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 15,
        bgcolor: "rgba(252,250,220,0.3)",
        name: "Crash Site",
        class: "future",
      },
    ],
  };

  var nd = {
    name: "Day and Night - Tyrie centrale",
    link: "",
    type: "wb",
    phases: [
      { duration: 25, bgcolor: "#1998B6", name: "Night" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #1998B6, #BFEFFF )",
        name: "Dawn",
      },
      { duration: 70, bgcolor: "#BFEFFF", name: "Day" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #BFEFFF, #1998B6 )",
        name: "Dusk",
      },
      { duration: 15, bgcolor: "#1998B6", name: "Night" },
      {
        duration: 15,
        bgcolor: "rgba(25,152,182,0.3)",
        name: "Night",
        class: "future",
      },
    ],
  };

  var awb = {
    name: "Current Events",
    link: "en/pages/succes/histoires-annexes/",
    type: "s4",
    phases: [
      { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
        name: "Portals (Duration 5 minutes)",
        link: "en/pages/succes/histoires-annexes/hspof-menace-en-eveil.html#timer",
      },
      { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
        name: "Portals (Duration 5 minutes)",
        link: "en/pages/succes/histoires-annexes/hspof-menace-en-eveil.html#timer",
      },
      {
        duration: 15,
        bgcolor: "rgba(113,134,135,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var la = {
    name: "Halloween - Lion's Arch",
    link: "en/pages/succes/festivals/halloween/",
    type: "wb",
    phases: [
      {
        duration: 120,
        bgcolor: "linear-gradient(90deg, #ED9F4F, #efb981)",
        name: "Your Mad King says...",
      },
      {
        duration: 15,
        bgcolor: "rgba(237,159,79,0.3)",
        name: "Your Mad King says...",
        class: "future",
      },
    ],
  };

  var ld = {
    name: "Lake Doric",
    link: "en/pages/extension/gw2-hot/lac-doric/",
    type: "s3",
    phases: [
      { duration: 30, bgcolor: "rgb(240,156, 86)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(227,119, 30)",
        name: "Noran's Homestead",
        chatlink: "[&BK8JAAA=]",
      },
      {
        duration: 45,
        bgcolor: "rgb(239,172,116)",
        name: "Saidra's Haven",
        chatlink: "[&BK0JAAA=]",
      },
      {
        duration: 15,
        bgcolor: "rgb(240,156, 86)",
        name: "New Loamhurst",
        chatlink: "[&BLQJAAA=]",
      },
      {
        duration: 15,
        bgcolor: "rgba(240,156, 86,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofoc = {
    name: "Crystal Oasis",
    img: "/medias/images/coffreoasischoixduheros.png",
    link: "en/pages/extension/gw2-pof/oasis-de-cristal/",
    type: "pof",
    phases: [
      { duration: 5, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(41,128,185)",
        name: "Casino Blitz",
        chatlink: "[&BLsKAAA=]",
        link: "en/pages/extension/gw2-pof/oasis-de-cristal/metapof-casino-express.html",
        chest_key: "crystal_oasis_heros_choice_chest",
        chest_img: "/medias/images/coffreoasischoixduheros.png",
      },
      { duration: 95, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 5,
        bgcolor: "rgba(61,86,110,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 10,
        bgcolor: "rgba(41,128,185,0.3)",
        name: "Casino",
        class: "future",
      },
    ],
  };

  var pofht = {
    name: "Desert Highlands",
    link: "en/pages/extension/gw2-pof/hautes-terres-du-desert/",
    type: "pof",
    phases: [
      { duration: 60, bgcolor: "rgb(203,208,211)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(127,140,141)",
        name: "Buried Treasure",
        link: "en/pages/extension/gw2-pof/hautes-terres-du-desert/metapof-tresor-enfoui.html",
      },
      { duration: 40, bgcolor: "rgb(203,208,211)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(203,208,211,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofre = {
    name: "Elon Riverlands",
    img: "/medias/images/coffreelonchoixduheros.png",
    link: "en/pages/extension/gw2-pof/rives-de-l-elon/",
    type: "pof",
    phases: [
      { duration: 90, bgcolor: "rgb(240,128,128)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Path of Ascension",
        chatlink: "[&BFMKAAA=]",
        link: "en/pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
      },
      { duration: 10, bgcolor: "rgb(240,128,128)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Doppelganger",
        chatlink: "[&BFMKAAA=]",
        link: "en/pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
        chest_key: "elon_riverlands_heros_choice_chest",
        chest_img: "/medias/images/coffreelonchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(240,128,128,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofd = {
    name: "The Desolation",
    img: "/medias/images/coffredesolationchoixduheros.png",
    link: "en/pages/extension/gw2-pof/la-desolation/",
    type: "pof",
    phases: [
      { duration: 30, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Junundu Rising",
        chatlink: "[&BMEKAAA=]",
        link: "en/pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(120,67,56)",
        name: "Maws of Torment",
        chatlink: "[&BKMKAAA=]",
        link: "en/pages/extension/gw2-pof/la-desolation/metapof-les-gueules-du-tourment.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Junundu Rising",
        chatlink: "[&BMEKAAA=]",
        link: "en/pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(240,178,122,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofdv = {
    name: "Domain of Vabbi",
    img: "/medias/images/coffrevabbichoixduheros.png",
    link: "en/pages/extension/gw2-pof/domaine-de-vabbi/",
    type: "pof",
    phases: [
      {
        duration: 15,
        bgcolor: "rgb(73,34,88)",
        name: "Forged with Fire",
        chatlink: "[&BEoKAAA=]",
        link: "en/pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      { duration: 15, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(142,68,173)",
        name: "Serpents' Ire",
        chatlink: "[&BHQKAAA=]",
        link: "en/pages/extension/gw2-pof/domaine-de-vabbi/metapof-le-courroux-des-serpents.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgb(73,34,88)",
        name: "Forged with Fire",
        chatlink: "[&BEoKAAA=]",
        link: "en/pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      { duration: 45, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(73,34,88,0.3)",
        name: "Forged with Fire",
        class: "future",
      },
    ],
  };

  var pofdi = {
    name: "Domain of Istan",
    link: "en/pages/extension/gw2-pof/domaine-d-istan/",
    type: "s4",
    phases: [
      { duration: 10, bgcolor: "#6b5a2a", name: "Palawadan" },
      { duration: 15, bgcolor: "#b3a16d", name: "Night" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #b3a16d, #bfa324 )",
        name: "Dawn",
      },
      {
        duration: 70,
        bgcolor: "#bfa324",
        name: "Great Hall (every 15 minutes after completion)",
        link: "en/pages/extension/gw2-pof/domaine-d-istan/meta-grand-salle-du-croissant-mordant.html",
      },
      {
        duration: 20,
        bgcolor: "#6b5a2a",
        name: "Palawadan",
        link: "en/pages/extension/gw2-pof/domaine-d-istan/meta-palawadan.html",
      },
      {
        duration: 10,
        bgcolor: "rgba(107,90,42,0.3)",
        name: "Palawadan",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(179,161,109,0.3)",
        name: "Night",
        class: "future",
      },
    ],
  };
  var zeghai = {
    name: "Zeghai of the Lost",
    link: "en/pages/guides/equipement-hl/armes-des-brumes.html",
    type: "hot",
    phases: [
      { duration: 15, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(117,106,119)",
        name: "Zeghai (location)",
        link: "en/pages/guides/equipement-hl/armes-des-brumes.html#timer",
      },
      { duration: 35, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(117,106,119)",
        name: "Zeghai (location)",
        link: "en/pages/guides/equipement-hl/armes-des-brumes.html#timer",
      },
      { duration: 20, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(217,188,222,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var f4v = {
    name: "Labyrinthine Cliffs",
    link: "en/pages/succes/festivals/festival-des-quatre-vents/",
    type: "wb",
    phases: [
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Skiff Race" },
      { duration: 20, bgcolor: "rgb(246,194,255)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(224,54,255)",
        name: "Treasure Hunt",
        link: "en/pages/succes/festivals/festival-des-quatre-vents/activites/chasse-aux-tresors.html",
      },
      { duration: 15, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Skimmer Race" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Fishing" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Dolyak Race" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      {
        duration: 10,
        bgcolor: "rgba(224,54,255,0.3)",
        name: "Skiff Race",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(246,194,255,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var fdr = {
    name: "Dragon Bash",
    link: "en/pages/succes/festivals/foire-du-dragon/",
    type: "wb",
    phases: [
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Wayfarer Foothills",
        chatlink: "[&BH0BAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Dredgehaunt Cliffs",
        chatlink: "[&BGMCAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Lornar's Pass",
        chatlink: "[&BJkBAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Snowden Drifts",
        chatlink: "[&BL4AAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Wayfarer Foothills",
        chatlink: "[&BH0BAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Dredgehaunt Cliffs",
        chatlink: "[&BGMCAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Lornar's Pass",
        chatlink: "[&BJkBAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Snowden Drifts",
        chatlink: "[&BL4AAAA=]",
      },
      {
        duration: 15,
        bgcolor:
          "linear-gradient( 90deg, rgba(85, 255, 234, 0.3), rgba(86, 154, 146, 0.3) )",
        name: "Wayfarer Foothills",
        chatlink: "[&BH0BAAA=]",
        class: "future",
      },
    ],
  };
  var pofpj = {
    name: "Jahai Bluffs",
    link: "en/pages/extension/gw2-pof/promontoire-de-jahai/",
    type: "s4",
    phases: [
      { duration: 60, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(155,80,186)",
        name: "Escorts",
        link: "en/pages/extension/gw2-pof/promontoire-de-jahai/metapof-proie-dangereuse.html#vrad",
      },
      {
        duration: 15,
        bgcolor: "rgb(142,68,173)",
        name: "Death-Branded Shatterer",
        link: "en/pages/extension/gw2-pof/promontoire-de-jahai/metapof-proie-dangereuse.html#destructeur",
      },
      { duration: 30, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(166,107,190,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofpct = {
    name: "Thunderhead Peaks",
    link: "en/pages/extension/gw2-pof/pics-de-chef-tonnerre/",
    type: "s4",
    phases: [
      { duration: 45, bgcolor: "rgb(202,202,202)", name: "Mist rift attack" },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #7A737C, #CACACA )",
        name: "The Oil Floes",
        link: "en/pages/extension/gw2-pof/pics-de-chef-tonnerre/flaques-d-huiles.html",
      },
      { duration: 45, bgcolor: "rgb(202,202,202)", name: "Mist rift attack" },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #7A737C, #CACACA )",
        name: "Thunderhead Keep",
        link: "en/pages/extension/gw2-pof/pics-de-chef-tonnerre/donjon-de-chef-tonnerre.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(202,202,202,0.3)",
        name: "Mist rift attack",
        class: "future",
      },
    ],
  };

  window["changeMetaEventsAccordingToHour"] = function (hour) {
    switch (currentHour) {
      case 0:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",
          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: "[&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "W & M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Timberline Falls",
              chatlink: "[&BEwCAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & S",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Wayfarer Foothills / Metrica Province",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Plains of Ashford / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 2:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Next convergences in 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Iron Marches",
              chatlink: "[&BOYBAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D & W",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Plains of Ashford / Gendarran Fields",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Gendarran Fields / Metrica Province",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

 window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 4:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Next convergences in 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Gendarran Fields",
              chatlink: "[&BOQAAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            {
              duration: 10,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & S & W",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Plains of Ashford / Metrica Province / Caledon Forest",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Gendarran Fields / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 6:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "W" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Timberline Falls",
              chatlink: "[&BEwCAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & S",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Wayfarer Foothills / Metrica Province",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Plains of Ashford / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

                window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 8:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Next convergences in 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Iron Marches",
              chatlink: "[&BOYBAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Plains of Ashford / Gendarran Fields",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Gendarran Fields / Metrica Province",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 10:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Next convergences in 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 30, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 15, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Gendarran Fields",
              chatlink: "[&BOQAAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "W",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Plains of Ashford / Metrica Province / Caledon Forest",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Gendarran Fields / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

                window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 12:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 30, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 75, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "W" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Timberline Falls",
              chatlink: "[&BEwCAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & S",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Wayfarer Foothills / Metrica Province",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Plains of Ashford / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 14:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Next convergences in 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 60, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            } /* verifier */,
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Iron Marches",
              chatlink: "[&BOYBAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Plains of Ashford / Metrica Province / Caledon Forest",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Gendarran Fields / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 16:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Next convergences in 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Gendarran Fields",
              chatlink: "[&BOQAAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "W",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Plains of Ashford / Metrica Province / Caledon Forest",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Gendarran Fields / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 18:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Timberline Falls",
              chatlink: "[&BEwCAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & S",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Wayfarer Foothills / Metrica Province",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Plains of Ashford / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 20:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Next convergences in 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Megadestroyer",
              chatlink: "[&BM0CAAA=]",
              link: "en/pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple Trouble",
              chatlink: "[&BKoBAAA=]",
              link: "en/pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Iron Marches",
              chatlink: "[&BOYBAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Plains of Ashford / Gendarran Fields",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Wayfarer Foothills / Gendarran Fields / Metrica Province",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 22:
        window["convjw"] = {
          name: "Convergences : Mount Balrior",
          link: "en/pages/extension/gw2-jw/convergences-mount-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Next convergences in 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "en/pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "en/pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "en/pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "The Shatterer",
              chatlink: "[&BE4DAAA=]",
              link: "en/pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Svanir Shaman",
              chatlink: "[&BH4BAAA=]",
              link: "en/pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Modniir Ulgoth",
              chatlink: " [&BLEAAAA=]",
              link: "en/pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Fire Elemental",
              chatlink: "[&BEcAAAA=]",
              link: "en/pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Mark II",
              chatlink: "[&BNQCAAA=]",
              link: "en/pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Great Jungle Wurm",
              chatlink: "[&BEEFAAA=]",
              link: "en/pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Claw of Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "en/pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Behemoth",
              chatlink: "[&BPcAAAA=]",
              link: "en/pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "en/pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 60, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Karka Queen",
              chatlink: "[&BNAGAAA=]",
              link: "en/pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "en/pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Side Stories - Anomalous Occurrences",

          link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomaly : Gendarran Fields",
              chatlink: "[&BOQAAAA=]",
              link: "en/pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            {
              duration: 10,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & S",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & S & W" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "W",
              class: "future",
            },
          ],
        };

        var awbs = {
          name: "Current Events",

          link: "en/pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Plains of Ashford / Metrica Province / Caledon Forest",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portals (Duration 5 minutes) : Queensdale / Gendarran Fields / Caledon Forest",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

 window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };
    
        break;
    }
  };

  /**
   * DONNÉES AGENTS DU PACTE EN
   */

  var reset_UTC_hour = 8;

  var pact_agents = [
    {
      day: "Sunday",
      loc: "Mehem@[&BIsHAAA=] Fox@[&BDoBAAA=] Derwena@[&BC0AAAA=] Yana@[&BP8DAAA=] Katyn@[&BIUCAAA=] Verma@[&BCECAAA=]",
    },
    {
      day: "Monday",
      loc: "Mehem@[&BIcHAAA=] Fox@[&BEwDAAA=] Derwena@[&BKYBAAA=] Yana@[&BNIEAAA=] Katyn@[&BIMCAAA=] Verma@[&BA8CAAA=]",
    },
    {
      day: "Tuesday",
      loc: "Mehem@[&BH8HAAA=] Fox@[&BEgAAAA=] Derwena@[&BBkAAAA=] Yana@[&BKgCAAA=] Katyn@[&BGQCAAA=] Verma@[&BIMBAAA=]",
    },
    {
      day: "Wednesday",
      loc: "Mehem@[&BH4HAAA=] Fox@[&BMIBAAA=] Derwena@[&BKEAAAA=] Yana@[&BP0CAAA=] Katyn@[&BDgDAAA=] Verma@[&BPEBAAA=]",
    },
    {
      day: "Thursday",
      loc: "Mehem@[&BKsHAAA=] Fox@[&BF0AAAA=] Derwena@[&BIMAAAA=] Yana@[&BO4CAAA=] Katyn@[&BF0GAAA=] Verma@[&BOQBAAA=]",
    },
    {
      day: "Friday",
      loc: "Mehem@[&BJQHAAA=] Fox@[&BMMCAAA=] Derwena@[&BNUGAAA=] Yana@[&BJsCAAA=] Katyn@[&BHsBAAA=] Verma@[&BNMAAAA=]",
    },
    {
      day: "Saturday",
      loc: "Mehem@[&BH8HAAA=] Fox@[&BNMCAAA=] Derwena@[&BJIBAAA=] Yana@[&BBEDAAA=] Katyn@[&BEICAAA=] Verma@[&BBABAAA=]",
    },
  ];
} else {
  /**
   * DONNÉES FR
   */

  var types = {
    wb: "Tyrie Centrale - World Boss - Saison 1",
    hot: "Heart of Thorns",
    s3: "Saison 3",
    pof: "Path of Fire",
    s4: "Saison 4",
    givre: "L'Épopée du givre",
    eod: "End of Dragons",
    soto: "Secrets of the Obscure",
    jw: "Janthir Wilds",
    voe: "Vision of Eternity",
  };

  var voerae = {
    name: "Rive aux épaves",
    link: "pages/extension/gw2-voe/rive-aux-epaves/",
    type: "voe",
    phases: [
      { duration: 40, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 20,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Bagarre des Cerf-Marteau !",
        chatlink: "[&BJEPAAA=]",
        link: "pages/extension/gw2-voe/rive-aux-epaves/wb-bagarre-des-cerf-marteau.html",
      },
      { duration: 60, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(170, 80, 130,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var voebe = {
    name: "Bois étoilé",
    link: "pages/extension/gw2-voe/bois-etoile/",
    type: "voe",
    phases: [
      {
        duration: 15,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Gardien de la forêt",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
      },
      { duration: 85, bgcolor: "rgba(170, 80, 130, 1)", name: "" },
      {
        duration: 20,
        bgcolor: "rgba(153, 0, 84, 1)",
        name: "Gardien de la forêt",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(153, 0, 84, 0.3)",
        name: "Gardien de la forêt",
        chatlink: "[&BJ4PAAA=]",
        link: "pages/extension/gw2-voe/bois-etoile/metavoe-gardien-de-la-foret.html",
        class: "future",
      },
    ],
  };


  var jwbn = {
    name: "Bava Nisos",
    link: "pages/extension/gw2-jw/bava-nisos/",
    type: "jw",
    phases: [
      { duration: 80, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(39,52,111)",
        name: "Un voyage titanesque",
        chatlink: "[&BGEPAAA=]",
        link: "pages/extension/gw2-jw/syntri-de-janthir/metajw-un-voyage-titanesque.html",
      },
      { duration: 15, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(80,122,170,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var jwjs = {
    name: "Syntri de Janthir",
    link: "pages/extension/gw2-jw/syntri-de-janthir/",
    type: "jw",
    phases: [
      { duration: 30, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(39,52,111)",
        name: "Brûme et monstres",
        chatlink: "[&BCoPAAA=]",
        link: "pages/extension/gw2-jw/syntri-de-janthir/metajw-brume-et-monstres.html",
        wb_key: "mists_and_monsters_titans",
        chest_img: "/medias/images/coffresyntrichoixduheros.png",
      },
      { duration: 65, bgcolor: "rgb(80,122,170)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(80,122,170,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var sotoaoc = {
    name: "Archipel de l'observatoire céleste",
    link: "pages/extension/gw2-soto/archipel-de-l-observatoire-celeste/",
    type: "soto",
    phases: [
      { duration: 60, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(255,187,51)",
        name: "Déverrouiller la Tour du sorcier",
        chatlink: "[&BL4NAAA=]",
        link: "pages/extension/gw2-soto/archipel-de-l-observatoire-celeste/metasoto-deverrouiller-la-tour-du-sorcier.html",
        chest_key: "skywatch_archipelago_heros_choice_chest",
        chest_img: "/medias/images/coffrearchipelchoixduheros.png",
      },
      { duration: 35, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(255,216,140,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var sototds = {
    name: "Tour du sorcier",
    link: "pages/extension/gw2-soto/la-tour-du-sorcier/",
    type: "soto",
    phases: [
      {
        duration: 20,
        bgcolor: "rgb(255,187,51)",
        name: "Vol de nuit",
        chatlink: "[&BLUNAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      { duration: 40, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 40,
        bgcolor: "rgb(255,187,51)",
        name: "Cible de dracaille",
        chatlink: "[&BB8OAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 15,
        bgcolor: "rgb(255,187,51)",
        name: "Cible & Vol de nuit",
        chatlink: "[&BLUNAAA=]",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 5,
        bgcolor: "rgb(255,187,51)",
        name: "V",
        link: "pages/extension/gw2-soto/la-tour-du-sorcier/la-tour-du-sorcier-succes-d-exploration.html#aventures",
      },
      {
        duration: 15,
        bgcolor: "rgba(255,187,51,0.3)",
        name: "Vol de nuit",
        class: "future",
      },
    ],
  };

  var sotoa = {
    name: "Amnytas",
    link: "pages/extension/gw2-soto/amnytas/",
    type: "soto",
    phases: [
      {
        duration: 25,
        bgcolor: "rgb(255,187,51)",
        name: "La défense d'Amnytas",
        chatlink: "[&BDQOAAA=]",
        link: "pages/extension/gw2-soto/amnytas/metasoto-la-defense-d-amnytas.html",
        chest_key: "amnytas_heros_choice_chest",
        chest_img: "/medias/images/coffreamnitaschoixduheros.png",
      },
      { duration: 95, bgcolor: "rgb(255,216,140)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(255,187,51,0.3)",
        name: "La défense d'Amnytas",
        class: "future",
      },
    ],
  };

  var soton = {
    name: "Nayos intérieur",
    link: "pages/extension/gw2-soto/nayos-interieur/",
    type: "soto",
    mode: "notimer",
    phases: [
      {
        duration: 25,
        bgcolor: "rgb(127,100,158)",
        name: "Chemin vers Heitor (Sans timer, Complétez 20 événements, ∞)",
        chatlink: "[&BGYOAAA=]",
        link: "pages/extension/gw2-soto/nayos-interieur/metasoto-chemin-vers-heitor.html",
        chest_key: "inner_nayos_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 25,
        bgcolor: "rgb(90,33,44)",
        name: "Les crocs qui grincent (Sans timer, Complétez Chemin vers Heitor)",
        chatlink: "[&BHYOAAA=]",
        link: "pages/extension/gw2-soto/environs-de-nyedra/metasoto-les-crocs-qui-grincent.html",
        chest_key: "inner_nayos_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 70,
        bgcolor: "rgb(127,34,21)",
        name: "Dans l'antre de l'araignée (Sans timer, Complétez Les crocs qui grincent)",
        chatlink: "[&BHYOAAA=]",
        link: "pages/extension/gw2-soto/nayos-interieur-citadelle-de-zakiros/metasoto-dans-l-antre-de-l-araignee.html",
        chest_key: "citadel_of_zakiros_heros_choice_chest",
        chest_img: "/medias/images/coffreinnerchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(127,100,158,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var vanillas1cm = {
    name: "Champs de Gendarran - Chaos mécanique",
    link: "pages/succes/chroniques/s1/",
    type: "wb",
    phases: [
      { duration: 60, bgcolor: "rgb(64,52,56)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(148,124,161)",
        name: "Invasion mécanique",
        chatlink: "[&BI8BAAA=]",
        link: "pages/succes/chroniques/s1/chaos-mecanique.html#explo",
      },
      { duration: 45, bgcolor: "rgb(64,52,56)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(64,52,56,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodpds = {
    name: "Province de Seitung",
    link: "pages/extension/gw2-eod/province-de-seitung/",
    type: "eod",
    phases: [
      { duration: 90, bgcolor: "rgb(236, 185, 219)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(180, 132, 164)",
        name: "Assaut étherlame",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(180, 132, 164)",
        name: "Boss",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html#renyak",
        chest_key: "seitung_province_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(236, 185, 219,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodnk = {
    name: "Néo-Kaineng",
    link: "pages/extension/gw2-eod/neo-kaineng/",
    type: "eod",
    phases: [
      {
        duration: 30,
        bgcolor: "rgb(141, 132, 72)",
        name: "Panne totale à Kaineng",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        chest_key: "new_kaineng_city_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      { duration: 90, bgcolor: "rgb(196, 185, 122)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(141, 132, 72, 0.3)",
        name: "Panne totale",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        class: "future",
      },
    ],
  };

  var eodtse = {
    name: "Terres sauvages d'Echovald",
    link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/",
    type: "eod",
    phases: [
      { duration: 30, bgcolor: "rgb(116, 154, 118)", name: "" },
      {
        duration: 35,
        bgcolor: "rgb(103, 210, 97)",
        name: "Guerre des gangs",
        chatlink: "[&BMwMAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-guerre-des-gangs.html",
        chest_key: "echovald_wilds_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      { duration: 35, bgcolor: "rgb(116, 154, 118)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(77, 158, 74)",
        name: "Fort de Trembleforêt",
        chatlink: "[&BNQMAAA=][&BDkNAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-assaut-du-fort-trembleforet.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(116, 154, 118, 0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodtrdr = {
    name: "Trépas du dragon",
    link: "pages/extension/gw2-eod/trepas-du-dragon/",
    type: "eod",
    phases: [
      { duration: 5, bgcolor: "rgb(0, 149, 170)", name: "Prép." },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225)",
        name: "Abîme de jade",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
      },
      {
        duration: 32,
        bgcolor: "rgb(0, 149, 170)",
        name: "Préparation",
        chatlink: "[&BKIMAAA=]",
      },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225)",
        name: "Abîme de jade",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
      },
      { duration: 7, bgcolor: "rgb(0, 149, 170)", name: "Prép." },
      {
        duration: 60,
        bgcolor: "rgb(72, 209, 204)",
        name: "Bataille de la Mer de Jade",
        chatlink: "[&BKIMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-bataille-de-la-mer-de-jade.html",
        chest_key: "dragons_end_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 5,
        bgcolor: "rgba(0, 149, 170, 0.3)",
        name: "Prép.",
        class: "future",
      },
      {
        duration: 8,
        bgcolor: "rgb(75, 204, 225, 0.3)",
        name: "Abîme de jade",
        chatlink: "[&BKIMAAA=][&BPUMAAA=]",
        link: "pages/extension/gw2-eod/trepas-du-dragon/metaeod-abime-de-jade.html",
        class: "future",
      },
      {
        duration: 2,
        bgcolor: "rgb(0, 149, 170, 0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodfg = {
    name: "Fosse de Gyala",
    link: "pages/extension/gw2-eod/fosse-de-gyala/",
    type: "eod",
    mode: "notimer",
    phases: [
      {
        duration: 120,
        bgcolor: "rgb(42,147,47)",
        name: "La crise du jade (Sans timer, ∞ Relance continuelle 15 minutes après le précédent méta)",
        chatlink: "[&BKoNAAA=]",
        link: "pages/extension/gw2-eod/fosse-de-gyala/fosse-de-gyala-meta-evenement.html",
        chest_key: "gyala_delve_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(42,147,47,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var eodndc = {
    name: "Cycle Jour-Nuit - Cantha",
    link: "",
    type: "eod",
    phases: [
      { duration: 35, bgcolor: "#1998B6", name: "Nuit" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #1998B6, #BFEFFF )",
        name: "Aube",
      },
      { duration: 55, bgcolor: "#BFEFFF", name: "Jour" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #BFEFFF, #1998B6 )",
        name: "Soir",
      },
      { duration: 20, bgcolor: "#1998B6", name: "Nuit" },
      {
        duration: 15,
        bgcolor: "rgba(25,152,182,0.3)",
        name: "Nuit",
        class: "future",
      },
    ],
  };

  var odn2 = {
    name: "Œil du nord",
    link: "pages/succes/chroniques/s1/",
    type: "wb",
    phases: [
      {
        duration: 20,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "Marionnette détraquée",
        chatlink: "[&BAkMAAA=]",
        link: "pages/succes/histoires-annexes/la-marionnette-detraquee/la-marionnette-detraquee.html",
      },
      {
        duration: 10,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "Bataille pour l'Arche du Lion",
        chatlink: "[&BOMAAAA=]",
        link: "pages/succes/chroniques/s1/la-bataille-pour-l-arche-du-lion.html",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 30,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(#9F5AD2, #D25AAC)",
        name: "Tour des Cauchemars",
        chatlink: "[&BAYAAAA=]",
        link: "pages/succes/chroniques/s1/tour-des-cauchemars.html",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.7), rgba(210,90,172,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(159,90,210,0.3), rgba(210,90,172,0.3))",
        name: "La marionnette d.",
        chatlink: "[&BAkMAAA=]",
        link: "pages/succes/histoires-annexes/la-marionnette-detraquee/la-marionnette-detraquee.html",
        class: "future",
      },
    ],
  };

  var odn = {
    name: "Œil du nord - Champion",
    link: "pages/extension/gw2-pof/l-epopee-du-givre/visions-du-passe/l-acier-et-le-feu/oeil-du-nord/",
    type: "givre",
    phases: [
      {
        duration: 60,
        bgcolor: "linear-gradient(rgba(255,85,23,0.7), rgba(32,166,208,0.7))",
        name: "",
      },
      {
        duration: 25,
        bgcolor: "linear-gradient(#ff5517, #20a6d0)",
        name: "Tempête de dragons",
        chatlink: "[&BAkMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/champions/tempete-de-dragon.html",
      },
      {
        duration: 35,
        bgcolor: "linear-gradient(rgba(255,85,23,0.7), rgba(32,166,208,0.7))",
        name: "",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient(rgba(255,85,23,0.3), rgba(32,166,208,0.3))",
        name: "",
        class: "future",
      },
    ],
  };

  var fdb = {
    name: "Frontière de Bjora",
    link: "pages/extension/gw2-pof/frontiere-de-bjora/",
    type: "givre",
    phases: [
      {
        duration: 20,
        bgcolor: "rgb(129,247,243)",
        name: "Tempêtes hivernales",
        chatlink: "[&BCAMAAA=][&BCgMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/murmure-dans-la-nuit/metapof-tempetes-hivernales.html",
      },
      { duration: 45, bgcolor: "rgb(169,226,243)", name: "" },
      {
        duration: 35,
        bgcolor: "rgb(8,138,133)",
        name: "Drakkar",
        chatlink: "[&BDkMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/une-ombre-dans-la-glace/drakkar.html",
        wb_key: "drakkar",
        chest_img: "/medias/images/coffre-1.png",
      },
      { duration: 5, bgcolor: "rgb(169,226,243)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(129,247,243)",
        name: "Tempêtes hivernales",
        chatlink: "[&BCAMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/murmure-dans-la-nuit/metapof-tempetes-hivernales.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(129,247,243,0.3)",
        name: "",
        chatlink: "",
        link: "",
        class: "future",
      },
    ],
  };

  var cku = {
    name: "Vallée de Grothmar - Caveau de Khan-Ur",
    link: "pages/extension/gw2-pof/vallee-de-grothmar/",
    type: "givre",
    phases: [
      { duration: 10, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(142,81,24)",
        name: "C. de l'effigie en feu (Clé. de Flammes)",
        chatlink: "[&BBsMAAA=][&BAcMAAA=][&BB0MAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#effigie",
      },
      { duration: 13, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(59,72,91)",
        name: "S. de la légende funeste (Clé. des Cendres)",
        chatlink: "[&BA4MAAA=][&BAUMAAA=][&BAEMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#sanctuaire",
      },
      { duration: 7, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 18,
        bgcolor: "rgb(169,51,21)",
        name: "Fosse à limons (Clé. Sanglante)",
        chatlink: "[&BPgLAAA=][&BP0LAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#fosse",
      },
      { duration: 17, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(91,62,86)",
        name: "Concert de Métal légion (Clé. de Fer)",
        chatlink: "[&BPgLAAA=][&BBkMAAA=]",
        link: "pages/extension/gw2-pof/l-epopee-du-givre/vallee-de-grothmar/metapof-caveau-de-khan-ur.html#concert",
      },
      { duration: 5, bgcolor: "rgb(67,46,19)", name: "" },
      {
        duration: 10,
        bgcolor: "rgba(67,46,19,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(142,81,24,0.3)",
        name: "Effigie",
        class: "future",
      },
    ],
  };

  var pa = {
    name: "Pierres amalgamées",
    link: "pages/guides/la-forge-mystique/la-forge-mystique-autres-equipements.html#pierre",
    phases: [
      { duration: 5, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(41,128,185)",
        name: "Casino express",
        chatlink: "[&BLsKAAA=]",
        link: "pages/extension/gw2-pof/oasis-de-cristal/metapof-casino-express.html",
        chest_key: "crystal_oasis_heros_choice_chest",
        chest_img: "/medias/images/coffreoasischoixduheros.png",
      },
      { duration: 5, bgcolor: "#ffbdbd", name: "Prep" },
      {
        duration: 20,
        bgcolor: "#f99",
        name: "Régents Chaks",
        chatlink: "[&BPUHAAA=]",
        link: "pages/extension/gw2-hot/profondeurs-verdoyantes/le-regent-chak.html",
        chest_key: "tangled_depths_heros_choice_chest",
        chest_img: "/medias/images/coffrebprofchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(73,34,88)",
        name: "Forgé par le feu",
        chatlink: "[&BEoKAAA=]",
        link: "pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      {
        duration: 10,
        bgcolor: "#EAB700",
        name: "Octoliane",
        chatlink: "[&BMYHAAA=]",
        link: "pages/extension/gw2-hot/bassin-aurique/bassin-aurique-guide.html",
        chest_key: "auric_basin_heros_choice_chest",
        chest_img: "/medias/images/coffrebassinchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Le soulèvement des junundus",
        chatlink: "[&BMEKAAA=]",
        link: "pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Sosie fou",
        chatlink: "[&BFMKAAA=]",
        link: "pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
        chest_key: "elon_riverlands_heros_choice_chest",
        chest_img: "/medias/images/coffreelonchoixduheros.png",
      },
      {
        duration: 5,
        bgcolor: "rgba(61,86,110,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 10,
        bgcolor: "rgba(41,128,185,0.3)",
        name: "Casino",
        class: "future",
      },
    ],
  };

  var pa2 = {
    name: "Pierres amalgamées 2",
    link: "en/pages/guides/la-forge-mystique/la-forge-mystique-autres-equipements.html#pierre",
    phases: [
      {
        duration: 15,
        bgcolor: "rgb(141, 132, 72)",
        name: "Panne totale à Kaineng",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        chest_key: "new_kaineng_city_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "#6DAC2F",
        name: "Canopée de nuit",
        chest_key: "verdant_brink_heros_choice_chest",
        chest_img: "/medias/images/coffreoreeechoixduheros.png",
      },
      {
        duration: 30,
        bgcolor: "rgb(103, 210, 97)",
        name: "Guerre des gangs",
        chatlink: "[&BMwMAAA=]",
        link: "pages/extension/gw2-eod/terres-sauvages-d-echovald/metaeod-guerre-des-gangs.html",
        chest_key: "echovald_wilds_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 20,
        bgcolor: "linear-gradient(#ff5517, #20a6d0)",
        name: "Tempête de dragons (ou Drakkar)",
        chatlink: "[&BAkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/champions/tempete-de-dragon.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(8,138,133)",
        name: "Drakkar",
        chatlink: "[&BDkMAAA=]",
        link: "en/pages/extension/gw2-pof/l-epopee-du-givre/frontiere-de-bjora/une-ombre-dans-la-glace/drakkar.html",
        wb_key: "drakkar",
        chest_img: "/medias/images/coffre-1.png",
      },
      {
        duration: 20,
        bgcolor: "rgb(180, 132, 164)",
        name: "Assaut étherlame",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html",
      },
      {
        duration: 10,
        bgcolor: "rgb(180, 132, 164)",
        name: "Boss",
        chatlink: "[&BGUNAAA=]",
        link: "pages/extension/gw2-eod/province-de-seitung/metaeod-assaut-etherlame.html#renyak",
        chest_key: "seitung_province_heros_choice_chest",
        chest_img: "/medias/images/coffreseodchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(141, 132, 72, 0.3)",
        name: "Panne totale à Kaineng",
        chatlink: "[&BCANAAA=][&BJ0MAAA=][&BLoMAAA=]",
        link: "pages/extension/gw2-eod/neo-kaineng/metaeod-panne-totale-a-kaineng.html",
        class: "future",
      },
    ],
  };

  var vb = {
    name: "Orée d'émeraude (VB)",
    link: "pages/extension/gw2-hot/oree-d-emeraude/",
    type: "hot",
    phases: [
      { duration: 10, bgcolor: "#84C147", name: "" },
      {
        duration: 20,
        bgcolor: "#6DAC2F",
        name: "Canopée de nuit",
        chest_key: "verdant_brink_heros_choice_chest",
        chest_img: "/medias/images/coffreoreeechoixduheros.png",
      },
      { duration: 75, bgcolor: "#C4E2A5", name: "Jour" },
      { duration: 15, bgcolor: "#84C147", name: "Nuit" },
      {
        duration: 10,
        bgcolor: "rgba(132,193,71,0.3)",
        name: "Nuit",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(109,172,47,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var ab = {
    name: "Bassin aurique (AB)",
    link: "pages/extension/gw2-hot/bassin-aurique/",
    type: "hot",
    phases: [
      { duration: 45, bgcolor: "#FFE37F", name: "" },
      {
        duration: 15,
        bgcolor: "#FFD53D",
        name: "Défis",
        chatlink: "[&BMYHAAA=]",
      },
      {
        duration: 20,
        bgcolor: "#EAB700",
        name: "Octoliane",
        chatlink: "[&BMYHAAA=]",
        link: "pages/extension/gw2-hot/bassin-aurique/bassin-aurique-guide.html",
        chest_key: "auric_basin_heros_choice_chest",
        chest_img: "/medias/images/coffrebassinchoixduheros.png",
      },
      { duration: 10, bgcolor: "#FFF1C1", name: "Pause" },
      { duration: 30, bgcolor: "#FFE37F", name: "Pilliers" },
      {
        duration: 15,
        bgcolor: "rgba(255,227,127,0.3)",
        name: "Pilliers",
        class: "future",
      },
    ],
  };

  var td = {
    name: "Profondeurs verd. (TD)",
    link: "pages/extension/gw2-hot/profondeurs-verdoyantes/",
    type: "hot",
    phases: [
      { duration: 25, bgcolor: "#FFD7D7", name: "" },
      { duration: 5, bgcolor: "#ffbdbd", name: "Prep" },
      {
        duration: 20,
        bgcolor: "#f99",
        name: "Régents Chaks",
        chatlink: "[&BPUHAAA=]",
        link: "pages/extension/gw2-hot/profondeurs-verdoyantes/le-regent-chak.html",
        chest_key: "tangled_depths_heros_choice_chest",
        chest_img: "/medias/images/coffrebprofchoixduheros.png",
      },
      { duration: 70, bgcolor: "#FFD7D7", name: "Aidez les avant-poste" },
      {
        duration: 15,
        bgcolor: "rgba(255,215,215,0.3)",
        name: "Aidez les avant-poste",
        class: "future",
      },
    ],
  };

  var ds = {
    name: "Repli du Dragon (DS)",
    link: "pages/extension/gw2-hot/repli-du-dragon/",
    type: "hot",
    phases: [
      {
        duration: 90,
        bgcolor: "linear-gradient(90deg, #bfbbdd, #cfcce6)",
        name: "",
      },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #9f99cc, #afaad5)",
        name: "Début",
        chatlink: "[&BBAIAAA=]",
        link: "pages/extension/gw2-hot/repli-du-dragon/meta-la-bouche-de-mordremoth.html",
        chest_key: "dragons_stand_heros_choice_chest",
        chest_img: "/medias/images/coffrereplichoixduheros.png",
      },
      {
        duration: 15,
        bgcolor:
          "linear-gradient(90deg, rgba(175,170,213,0.3), rgba(191,187,221,0.3))",
        name: "",
        class: "future",
      },
    ],
  };

  var dt = {
    name: "Cimesèche (DT)",
    link: "pages/mises-a-jour-passees/col-aride/",
    type: "wb",
    phases: [
      {
        duration: 40,
        bgcolor: "#FCFADC",
        name: "Site de crash",
        link: "pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 20,
        bgcolor: "#DED98A",
        name: "Tempête",
        link: "pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 40,
        bgcolor: "#FCFADC",
        name: "Site de crash",
        link: "pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 20,
        bgcolor: "#DED98A",
        name: "Tempête",
        link: "pages/mises-a-jour-passees/col-aride/col-aride-guide.html#timer",
      },
      {
        duration: 15,
        bgcolor: "rgba(252,250,220,0.3)",
        name: "Site de crash",
        class: "future",
      },
    ],
  };

  var nd = {
    name: "Cycle Jour-Nuit - Tyrie centrale",
    link: "",
    type: "wb",
    phases: [
      { duration: 25, bgcolor: "#1998B6", name: "Nuit" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #1998B6, #BFEFFF )",
        name: "Aube",
      },
      { duration: 70, bgcolor: "#BFEFFF", name: "Jour" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #BFEFFF, #1998B6 )",
        name: "Soir",
      },
      { duration: 15, bgcolor: "#1998B6", name: "Nuit" },
      {
        duration: 15,
        bgcolor: "rgba(25,152,182,0.3)",
        name: "Nuit",
        class: "future",
      },
    ],
  };

  var awb = {
    name: "Événements actuels",
    link: "succes/histoires-annexes/",
    type: "s4",
    phases: [
      { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
        name: "Portails (Durée 5 minutes)",
        link: "pages/succes/histoires-annexes/hspof-menace-en-eveil.html#timer",
      },
      { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
      {
        duration: 30,
        bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
        name: "Portails (Durée 5 minutes)",
        link: "pages/succes/histoires-annexes/hspof-menace-en-eveil.html#timer",
      },
      {
        duration: 15,
        bgcolor: "rgba(113,134,135,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var la = {
    name: "Halloween - Arche du Lion",
    link: "pages/succes/festivals/halloween/",
    type: "wb",
    phases: [
      {
        duration: 120,
        bgcolor: "linear-gradient(90deg, #ED9F4F, #efb981)",
        name: "Votre Roi Dément a dit...",
        chatlink: "[&BBEEAAA=]",
        link: "pages/succes/festivals/halloween/activites/activite-votre-roi-dement-a-dit.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(237,159,79,0.3)",
        name: "Votre Roi Dément a dit...",
        class: "future",
      },
    ],
  };

  var ld = {
    name: "Lac Doric",
    link: "pages/extension/gw2-hot/lac-doric/",
    type: "s3",
    phases: [
      { duration: 30, bgcolor: "rgb(240,156, 86)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(227,119, 30)",
        name: "Demeure de Noran",
        chatlink: "[&BK8JAAA=]",
      },
      {
        duration: 45,
        bgcolor: "rgb(239,172,116)",
        name: "Refuge de Saidra",
        chatlink: "[&BK0JAAA=]",
      },
      {
        duration: 15,
        bgcolor: "rgb(240,156, 86)",
        name: "Sylveglèbe-la-neuve",
        chatlink: "[&BLQJAAA=]",
      },
      {
        duration: 15,
        bgcolor: "rgba(240,156, 86,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofoc = {
    name: "Oasis de cristal",
    img: "/medias/images/coffreoasischoixduheros.png",
    link: "pages/extension/gw2-pof/oasis-de-cristal/",
    type: "pof",
    phases: [
      { duration: 5, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(41,128,185)",
        name: "Casino express",
        chatlink: "[&BLsKAAA=]",
        link: "pages/extension/gw2-pof/oasis-de-cristal/metapof-casino-express.html",
        chest_key: "crystal_oasis_heros_choice_chest",
        chest_img: "/medias/images/coffreoasischoixduheros.png",
      },
      { duration: 95, bgcolor: "rgb(61,86,110)", name: "" },
      {
        duration: 5,
        bgcolor: "rgba(61,86,110,0.3)",
        name: "",
        class: "future",
      },
      {
        duration: 10,
        bgcolor: "rgba(41,128,185,0.3)",
        name: "Casino",
        class: "future",
      },
    ],
  };

  var pofht = {
    name: "Hautes-terres du désert",
    link: "pages/extension/gw2-pof/hautes-terres-du-desert/",
    type: "pof",
    phases: [
      { duration: 60, bgcolor: "rgb(203,208,211)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(127,140,141)",
        name: "Trésor enfoui",
        link: "pages/extension/gw2-pof/hautes-terres-du-desert/metapof-tresor-enfoui.html",
      },
      { duration: 40, bgcolor: "rgb(203,208,211)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(203,208,211,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofre = {
    name: "Rives de l'Elon",
    img: "/medias/images/coffreelonchoixduheros.png",
    link: "pages/extension/gw2-pof/rives-de-l-elon/",
    type: "pof",
    phases: [
      { duration: 90, bgcolor: "rgb(240,128,128)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Ch. de Ascension",
        chatlink: "[&BFMKAAA=]",
        link: "pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
      },
      { duration: 10, bgcolor: "rgb(240,128,128)", name: "" },
      {
        duration: 10,
        bgcolor: "rgb(205,92,92)",
        name: "Sosie fou",
        chatlink: "[&BFMKAAA=]",
        link: "pages/extension/gw2-pof/rives-de-l-elon/metapof-le-chemin-vers-l-ascension.html",
        chest_key: "elon_riverlands_heros_choice_chest",
        chest_img: "/medias/images/coffreelonchoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgba(240,128,128,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofd = {
    name: "La Désolation",
    img: "/medias/images/coffredesolationchoixduheros.png",
    link: "pages/extension/gw2-pof/la-desolation/",
    type: "pof",
    phases: [
      { duration: 30, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Le soulèvement des junundus",
        chatlink: "[&BMEKAAA=]",
        link: "pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(120,67,56)",
        name: "Gueules des tourments",
        chatlink: "[&BKMKAAA=]",
        link: "pages/extension/gw2-pof/la-desolation/metapof-les-gueules-du-tourment.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 20,
        bgcolor: "rgb(173,41,13)",
        name: "Le soulèvement des junundus",
        chatlink: "[&BMEKAAA=]",
        link: "pages/extension/gw2-pof/la-desolation/metapof-soulevement-des-junundus.html",
        chest_key: "the_desolation_heros_choice_chest",
        chest_img: "/medias/images/coffredesolationchoixduheros.png",
      },
      { duration: 10, bgcolor: "rgb(240,178,122)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(240,178,122,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofdv = {
    name: "Domaine de Vabbi",
    img: "/medias/images/coffrevabbichoixduheros.png",
    link: "pages/extension/gw2-pof/domaine-de-vabbi/",
    type: "pof",
    phases: [
      {
        duration: 15,
        bgcolor: "rgb(73,34,88)",
        name: "Forgé par le feu",
        chatlink: "[&BEoKAAA=]",
        link: "pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      { duration: 15, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(142,68,173)",
        name: "Le courroux des serpents",
        chatlink: "[&BHQKAAA=]",
        link: "pages/extension/gw2-pof/domaine-de-vabbi/metapof-le-courroux-des-serpents.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      {
        duration: 15,
        bgcolor: "rgb(73,34,88)",
        name: "Forgé par le feu",
        chatlink: "[&BEoKAAA=]",
        link: "pages/extension/gw2-pof/domaine-de-vabbi/metapof-forge-par-le-feu.html",
        chest_key: "domain_of_vabbi_heros_choice_chest",
        chest_img: "/medias/images/coffrevabbichoixduheros.png",
      },
      { duration: 45, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(73,34,88,0.3)",
        name: "Forgé par le feu",
        class: "future",
      },
    ],
  };

  var pofdi = {
    name: "Domaine d'Istan",
    link: "pages/extension/gw2-pof/domaine-d-istan/",
    type: "s4",
    phases: [
      { duration: 10, bgcolor: "#6b5a2a", name: "Palawadan" },
      { duration: 15, bgcolor: "#b3a16d", name: "Nuit" },
      {
        duration: 5,
        bgcolor: "linear-gradient( 90deg, #b3a16d, #bfa324 )",
        name: "Aube",
      },
      {
        duration: 70,
        bgcolor: "#bfa324",
        name: "Grand-salle (toutes les 15 minutes après complétion)",
        link: "pages/extension/gw2-pof/domaine-d-istan/meta-grand-salle-du-croissant-mordant.html",
      },
      {
        duration: 20,
        bgcolor: "#6b5a2a",
        name: "Palawadan",
        link: "pages/extension/gw2-pof/domaine-d-istan/meta-palawadan.html",
      },
      {
        duration: 10,
        bgcolor: "rgba(107,90,42,0.3)",
        name: "Palawadan",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(179,161,109,0.3)",
        name: "Nuit",
        class: "future",
      },
    ],
  };
  var zeghai = {
    name: "Zeghai des égarés",
    link: "pages/guides/equipement-hl/armes-des-brumes.html",
    type: "hot",
    phases: [
      { duration: 15, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(117,106,119)",
        name: "Zeghai (emplacement)",
        link: "pages/guides/equipement-hl/armes-des-brumes.html#timer",
      },
      { duration: 35, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 25,
        bgcolor: "rgb(117,106,119)",
        name: "Zeghai (emplacement)",
        link: "pages/guides/equipement-hl/armes-des-brumes.html#timer",
      },
      { duration: 20, bgcolor: "rgb(217,188,222)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(217,188,222,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var f4v = {
    name: "Falaises labyrinthiques",
    link: "pages/succes/festivals/festival-des-quatre-vents/",
    type: "wb",
    phases: [
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Course d'esquif" },
      { duration: 20, bgcolor: "rgb(246,194,255)", name: "" },
      {
        duration: 30,
        bgcolor: "rgb(224,54,255)",
        name: "Chasse au trésor",
        link: "pages/succes/festivals/festival-des-quatre-vents/activites/chasse-aux-tresors.html",
      },
      { duration: 15, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Course Voldécume" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Pêche" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      { duration: 10, bgcolor: "rgb(224,54,255)", name: "Course Dolyak" },
      { duration: 5, bgcolor: "rgb(246,194,255)", name: "" },
      {
        duration: 10,
        bgcolor: "rgba(224,54,255,0.3)",
        name: "Course d'esquif",
        class: "future",
      },
      {
        duration: 5,
        bgcolor: "rgba(246,194,255,0.3)",
        name: "",
        class: "future",
      },
    ],
  };
  var fdr = {
    name: "Foire du Dragon",
    link: "pages/succes/festivals/foire-du-dragon/",
    type: "wb",
    phases: [
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Contreforts du voyageur",
        chatlink: "[&BH0BAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Falaises de Hantedraguerre",
        chatlink: "[&BGMCAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Passage de Lornar",
        chatlink: "[&BJkBAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Congères d'Antreneige",
        chatlink: "[&BL4AAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Contreforts du voyageur",
        chatlink: "[&BH0BAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Falaises de Hantedraguerre",
        chatlink: "[&BGMCAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Passage de Lornar",
        chatlink: "[&BJkBAAA=]",
      },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #55ffea, #569A92 )",
        name: "Congères d'Antreneige",
        chatlink: "[&BL4AAAA=]",
      },
      {
        duration: 15,
        bgcolor:
          "linear-gradient( 90deg, rgba(85, 255, 234, 0.3), rgba(86, 154, 146, 0.3) )",
        name: "Contreforts du voyageur",
        class: "future",
      },
    ],
  };
  var pofpj = {
    name: "Promontoire de Jahai",
    link: "pages/extension/gw2-pof/promontoire-de-jahai/",
    type: "s4",
    phases: [
      { duration: 60, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgb(155,80,186)",
        name: "Pré-événement",
        link: "pages/extension/gw2-pof/promontoire-de-jahai/metapof-proie-dangereuse.html#vrad",
      },
      {
        duration: 15,
        bgcolor: "rgb(142,68,173)",
        name: "Destructeur stigmatisé",
        link: "pages/extension/gw2-pof/promontoire-de-jahai/metapof-proie-dangereuse.html#destructeur",
      },
      { duration: 30, bgcolor: "rgb(166,107,190)", name: "" },
      {
        duration: 15,
        bgcolor: "rgba(166,107,190,0.3)",
        name: "",
        class: "future",
      },
    ],
  };

  var pofpct = {
    name: "Pics de Chef-Tonnerre",
    link: "pages/extension/gw2-pof/pics-de-chef-tonnerre/",
    type: "s4",
    phases: [
      { duration: 45, bgcolor: "rgb(202,202,202)", name: "Faille temporelle" },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #7A737C, #CACACA )",
        name: "Flaques d'huiles",
        link: "pages/extension/gw2-pof/pics-de-chef-tonnerre/flaques-d-huiles.html",
      },
      { duration: 45, bgcolor: "rgb(202,202,202)", name: "Faille temporelle" },
      {
        duration: 15,
        bgcolor: "linear-gradient( 90deg, #7A737C, #CACACA )",
        name: "Donjon de C-T",
        link: "pages/extension/gw2-pof/pics-de-chef-tonnerre/donjon-de-chef-tonnerre.html",
      },
      {
        duration: 15,
        bgcolor: "rgba(202,202,202,0.3)",
        name: "Faille temporelle",
        class: "future",
      },
    ],
  };

  window["changeMetaEventsAccordingToHour"] = function (hour) {
    switch (currentHour) {
      case 0:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",
          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: "[&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "V & M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Chutes de la canopée",
              chatlink: "[&BEwCAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & R",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Contreforts du Voyageur / Province de metrica",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Plaine d'Ashford / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 2:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Prochaines convergences dans 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Marais de fer",
              chatlink: "[&BOYBAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D & V",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Plaine d'Ashford / Champs de Gendarran",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Champs de Gendarran / Province de metrica",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 4:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Prochaines convergences dans 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Champs de Gandarran",
              chatlink: "[&BOQAAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            {
              duration: 10,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & R & V",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Plaine d'Ashford / Province de metrica / Forêt de Caledon",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Champs de Gendarran / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 6:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "V" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Chutes de la canopée",
              chatlink: "[&BEwCAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & R",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Contreforts du Voyageur / Province de metrica",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Plaine d'Ashford / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 8:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Prochaines convergences dans 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Marais de fer",
              chatlink: "[&BOYBAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Plaine d'Ashford / Champs de Gendarran",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Champs de Gendarran / Province de metrica",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 10:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Prochaines convergences dans 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 30, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 15, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Champs de Gandarran",
              chatlink: "[&BOQAAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "V",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Plaine d'Ashford / Province de metrica / Forêt de Caledon",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Champs de Gendarran / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };
  
        break;

      case 12:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 30, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 75, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "V" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Chutes de la canopée",
              chatlink: "[&BEwCAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & R",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Contreforts du Voyageur / Province de metrica",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Plaine d'Ashford / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 14:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Prochaines convergences dans 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 60, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            } /* verifier */,
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Marais de fer",
              chatlink: "[&BOYBAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Plaine d'Ashford / Province de metrica / Forêt de Caledon",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Champs de Gendarran / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 16:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Prochaines convergences dans 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Champs de Gandarran",
              chatlink: "[&BOQAAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "V",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Plaine d'Ashford / Province de metrica / Forêt de Caledon",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Champs de Gendarran / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 18:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 100, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 90, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 10, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Chutes de la canopée",
              chatlink: "[&BEwCAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "A & R",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Contreforts du Voyageur / Province de metrica",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Plaine d'Ashford / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 20:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            { duration: 60, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(39,52,111)",
              name: "Convergences",
              chatlink: "[&BK4OAAA=]",
              link: "pages/extension/gw2-jw/convergences-mont-balrior/",
            },
            { duration: 40, bgcolor: "rgb(80,122,170)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(80,122,170,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(255,216,140)",
              name: "Prochaines convergences dans 2h30...",
            },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Mégadestructeur",
              chatlink: "[&BM0CAAA=]",
              link: "pages/expeditions/world-boss/le-megadestructeur.html",
              wb_key: "megadestroyer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Triple terreur",
              chatlink: "[&BKoBAAA=]",
              link: "pages/expeditions/world-boss/triple-terreur/",
              wb_key: "triple_trouble_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 105, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(233,154,184,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Marais de fer",
              chatlink: "[&BOYBAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            { duration: 10, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "M & D",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Plaine d'Ashford / Champs de Gendarran",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Contreforts du Voyageur / Champs de Gendarran / Province de metrica",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Plateau de Diessa",
              chatlink: "[&BN0AAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              class: "future",
            },
          ],
        };

        break;

      case 22:
        window["convjw"] = {
          name: "Convergences : Mont Balrior",
          link: "pages/extension/gw2-jw/convergences-mont-balrior/",
          type: "jw",
          phases: [
            {
              duration: 120,
              bgcolor: "rgb(80,122,170)",
              name: "Prochaines convergences dans 2h...",
            },
            {
              duration: 15,
              bgcolor: "rgba(39,52,111,0.3)",
              name: "Convergences",
              class: "future",
            },
          ],
        };

        window["conv"] = {
          name: "Convergences",
          link: "pages/extension/gw2-soto/convergences/",
          type: "soto",
          phases: [
            { duration: 30, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 20,
              bgcolor: "rgb(255,187,51)",
              name: "Convergences",
              chatlink: "[&BB8OAAA=]",
              link: "pages/extension/gw2-soto/convergences/",
              chest_key: "convergence_heros_choice_chest",
              chest_img: "/medias/images/coffreconvergencechoixduheros.png",
            },
            { duration: 70, bgcolor: "rgb(255,216,140)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(255,216,140,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

        window["wb"] = {
          name: "World boss",

          link: "pages/expeditions/world-boss/",
          type: "wb",
          phases: [
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Le Destructeur",
              chatlink: "[&BE4DAAA=]",
              link: "pages/expeditions/world-boss/le-destructeur.html",
              wb_key: "the_shatterer",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Ch. de Svanir",
              chatlink: "[&BH4BAAA=]",
              link: "pages/expeditions/world-boss/gouffre-gele.html",
              wb_key: "svanir_shaman_chief",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Ulgoth le Modniir",
              chatlink: " [&BLEAAAA=]",
              link: "pages/expeditions/world-boss/ulgoth-le-modniir.html",
              wb_key: "modniir_ulgoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Élém. de feu",
              chatlink: "[&BEcAAAA=]",
              link: "pages/expeditions/world-boss/elementaire-de-feu-et-ogre-mecanique.html",
              wb_key: "fire_elemental",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Golem Marque II",
              chatlink: "[&BNQCAAA=]",
              link: "pages/expeditions/world-boss/golem-marque-ii.html",
              wb_key: "inquest_golem_mark_ii",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Guivre de la jungle",
              chatlink: "[&BEEFAAA=]",
              link: "pages/expeditions/world-boss/guivre-de-la-jungle.html",
              wb_key: "great_jungle_wurm",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#B9D0D5",
              name: "Griffe de Jormag",
              chatlink: "[&BHoCAAA=]",
              link: "pages/expeditions/world-boss/griffe-de-jormag.html",
              wb_key: "claw_of_jormag",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "#D7DFE1",
              name: "Béhémoth",
              chatlink: "[&BPcAAAA=]",
              link: "pages/expeditions/world-boss/behemoth-des-ombres.html",
              wb_key: "shadow_behemoth",
              chest_img: "/medias/images/coffre-1.png",
            },
            {
              duration: 15,
              bgcolor: "rgba(185,208,213,0.3)",
              name: "Taidha Covington",
              chatlink: "[&BKgBAAA=]",
              link: "pages/expeditions/world-boss/taidha-covington.html",
              wb_key: "admiral_taidha_covington",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["hwb"] = {
          type: "wb",
          phases: [
            { duration: 60, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "#EA568F",
              name: "Reine Karka",
              chatlink: "[&BNAGAAA=]",
              link: "pages/expeditions/world-boss/reine-karka.html",
              wb_key: "karka_queen",
              chest_img: "/medias/images/coffre-1.png",
            },
            { duration: 45, bgcolor: "#E99AB8", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(234, 86,143,0.3)",
              name: "Tequatl",
              chatlink: "[&BNABAAA=]",
              link: "pages/expeditions/world-boss/tequatl-le-sans-soleil.html",
              wb_key: "tequatl_the_sunless",
              chest_img: "/medias/images/coffre-1.png",
              class: "future",
            },
          ],
        };

        window["ean"] = {
          name: "Histoires secondaires - Occurrences d'anomalie",

          link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html",
          type: "s3",
          phases: [
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "M & D" },
            { duration: 5, bgcolor: "rgb(113,134,135)", name: "M & D" },
            {
              duration: 15,
              bgcolor: "rgb(190,135,70)",
              name: "Anomalie : Champs de Gandarran",
              chatlink: "[&BOQAAAA=]",
              link: "pages/succes/histoires-annexes/occurrences-d-anomalie.html#accumule",
            },
            {
              duration: 10,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            {
              duration: 15,
              bgcolor: "rgb(113,134,135)",
              name: "M & D & A & R",
            },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            { duration: 15, bgcolor: "rgb(113,134,135)", name: "A & R & V" },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "V",
              class: "future",
            },
          ],
        };

        window["awbs"] = {
          name: "Événements actuels",

          link: "pages/succes/histoires-annexes/",
          type: "s4",
          phases: [
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Plaine d'Ashford / Province de metrica / Forêt de Caledon",
            },
            { duration: 30, bgcolor: "rgb(113,134,135)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #BE8746, #718687)",
              name: "Portails (Durée 5 minutes) : Vallée de la reine / Champs de Gendarran / Forêt de Caledon",
            },
            {
              duration: 15,
              bgcolor: "rgba(113,134,135,0.3)",
              name: "",
              class: "future",
            },
          ],
        };

window["ift"] = {
          name: "Invasion des fractales en Tyrie",

          link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
          type: "wb",
          phases: [
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Terres sauvages de brisban",
              chatlink: "[&BHUAAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 30,
              bgcolor: "linear-gradient(90deg, #7202f1ff, #8840aaff)",
              name: "Invasion des fractales en Tyrie : Congères d'antreneige",
              chatlink: "[&BL8DAAA=]",
              link: "pages/succes/histoires-annexes/enquete-invasive.html#invasiontyrie",
            },
            { duration: 30, bgcolor: "rgba(162, 137, 173, 1)", name: "" },
            {
              duration: 15,
              bgcolor: "rgba(162, 137, 173, 0.3)",
              name: "Collines de Kessex",
              chatlink: "[&BBIAAAA=]",
              class: "future",
            },
          ],
        };

        break;
    }
  };

  /**
   * DONNÉES AGENTS DU PACTE
   */

  var reset_UTC_hour = 8;

  var pact_agents = [
    {
      day: "Dimanche",
      loc: "Mehem@[&BIsHAAA=] Fox@[&BDoBAAA=] Derwena@[&BC0AAAA=] Yana@[&BP8DAAA=] Katyn@[&BIUCAAA=] Verma@[&BCECAAA=]",
    },
    {
      day: "Lundi",
      loc: "Mehem@[&BIcHAAA=] Fox@[&BEwDAAA=] Derwena@[&BKYBAAA=] Yana@[&BNIEAAA=] Katyn@[&BIMCAAA=] Verma@[&BA8CAAA=]",
    },
    {
      day: "Mardi",
      loc: "Mehem@[&BH8HAAA=] Fox@[&BEgAAAA=] Derwena@[&BBkAAAA=] Yana@[&BKgCAAA=] Katyn@[&BGQCAAA=] Verma@[&BIMBAAA=]",
    },
    {
      day: "Mercredi",
      loc: "Mehem@[&BH4HAAA=] Fox@[&BMIBAAA=] Derwena@[&BKEAAAA=] Yana@[&BP0CAAA=] Katyn@[&BDgDAAA=] Verma@[&BPEBAAA=]",
    },
    {
      day: "Jeudi",
      loc: "Mehem@[&BKsHAAA=] Fox@[&BF0AAAA=] Derwena@[&BIMAAAA=] Yana@[&BO4CAAA=] Katyn@[&BF0GAAA=] Verma@[&BOQBAAA=]",
    },
    {
      day: "Vendredi",
      loc: "Mehem@[&BJQHAAA=] Fox@[&BMMCAAA=] Derwena@[&BNUGAAA=] Yana@[&BJsCAAA=] Katyn@[&BHsBAAA=] Verma@[&BNMAAAA=]",
    },
    {
      day: "Samedi",
      loc: "Mehem@[&BH8HAAA=] Fox@[&BNMCAAA=] Derwena@[&BJIBAAA=] Yana@[&BBEDAAA=] Katyn@[&BEICAAA=] Verma@[&BBABAAA=]",
    },
  ];
}

/**
 *
 * Calculate the metaEvent (with changing phases)
 * The function has different impl. depending of language (en or fr)
 * (see above jsons)
 *
 *  */
window["changeMetaEventsAccordingToHour"](getCurrentHour());

/**
 * SCRIPT TIMERS
 */

function autoConvertUTC2(document) {
  function pad(s) {
    return (s < 10 ? "0" : "") + s;
  }

  [].forEach.call(
    document.querySelectorAll(".utc-auto-convert2"),
    function (v, i) {
      var time = v.innerHTML.match(/(\d?\d):(\d\d)/);
      if (!time) {
        return;
      }

      var date = new Date();
      date.setUTCHours(time[1], time[2], 0, 0);

      if (date.getTimezoneOffset() != 0) {
        var offset = (-1 * date.getTimezoneOffset()) / 60;
        if (document.URL.indexOf("/en/") >= 0) {
          v.innerHTML =
            ' <span style="cursor:help; border-bottom:1px dotted #6E6E6E;" title="It\'s your time zone (UTC' +
            (offset < 0 ? offset : "+" + offset) +
            ')">' +
            pad(date.getHours()) +
            ":" +
            pad(date.getMinutes()) +
            "</span>";
        } else {
          v.innerHTML =
            ' <span style="cursor:help; border-bottom:1px dotted #6E6E6E;" title="C\'est votre fuseau horaire (UTC' +
            (offset < 0 ? offset : "+" + offset) +
            ')">' +
            pad(date.getHours()) +
            ":" +
            pad(date.getMinutes()) +
            "</span>";
        }
      }
    }
  );
}

function updateTimesToHour(wantedHour) {
  $(".event-bar-segment").each(function () {
    var offset = $(this).data("offset");
    var offsetHours = 0;

    if (offset > 119) {
      offsetHours = 2;
    } else if (offset > 59) {
      offsetHours = 1;
    }
    var correctedTime = "" + (wantedHour + offsetHours);

    var hour = ("00" + correctedTime).slice(-2);
    var minute = ("00" + (offset % 60)).slice(-2);

    $(this)
      .find(".event-time")
      .text(hour + ":" + minute);
  });
}

function updateTimes() {
  $(".event-bar-segment").each(function () {
    var offset = $(this).data("offset");
    var now2 = new Date();
    var startHour = Math.floor(now2.getUTCHours() / 2) * 2;
    var offsetHours = 0;

    if (offset > 119) {
      offsetHours = 2;
    } else if (offset > 59) {
      offsetHours = 1;
    }
    var correctedTime = "" + (startHour + offsetHours);

    var hour = ("00" + correctedTime).slice(-2);
    var minute = ("00" + (offset % 60)).slice(-2);

    $(this)
      .find(".event-time")
      .text(hour + ":" + minute);
  });
}

function movePointerToBase() {
  $(".event-pointer").css("left", "0%");
}

function movePointerToHour(moment) {
  var now = new Date();
  var hour = ("00" + now.getUTCHours()).slice(-2);
  var minute = ("00" + now.getUTCMinutes()).slice(-2);
  var currentLocalTime = moment;
  var localHour = ("00" + currentLocalTime.hour()).slice(-2);
  var localMinute = ("00" + currentLocalTime.minute()).slice(-2);
  var percentOfTwoHours = ((hour % 2) + minute / 60) * 50 * (120 / 135);

  $(".event-pointer .server span").text(hour + ":" + minute);
  $(".event-pointer .local.hour span").text(localHour + ":" + localMinute);
  $(".event-pointer").css("left", percentOfTwoHours + "%");

  var currentStartHour = Math.floor(now.getUTCHours() / 2) * 2;
  if (currentStartHour != currentHour) {
    window.location.reload(true);
  }
}

function _init_timers_toolbar() {
  $(document).on("click", "#timers-toggle a.toggle", function (e) {
    e.preventDefault();

    var type = $(this).data("type"),
      checked = $(this).hasClass("toggled"),
      timersTypes = localStorage.getItem("timersTypes"),
      arr = [],
      ipts = $("#timers-toggle a.toggle");

    if (!checked) {
      $(".type-" + type).removeClass("type-hidden");
      $(this).addClass("toggled");
      /* if( $('.type-titre').hasClass('toggled') ) {
              $('.timers-wrapper h2:not(.type-hidden)').removeClass('type-hiddens');
          }
          if(type == 'titre') {
              $('.timers-wrapper h2').removeClass('type-hiddens');
          } */
    } else {
      $(".type-" + type).addClass("type-hidden");
      $(this).removeClass("toggled");
      /* if(type == 'titre') {
        $('.timers-wrapper h2').addClass('type-hiddens');
      }*/
    }

    $.each(ipts, function (k, ipt) {
      var type = $(ipt).data("type");
      if ($(ipt).hasClass("toggled")) {
        arr.push(type);
      }
    });

    localStorage.setItem("timersTypes", arr);
  });

  // Gestion du bouton unique Select/Deselect All
  function updateToggleAllButtonLabel() {
    var total = $("#timers-toggle a.toggle").length;
    var toggled = $("#timers-toggle a.toggle.toggled").length;
    var allSelected = total > 0 && toggled === total;
    var isEN = isWebPageInEnglish();
    var label = allSelected ? (isEN ? "Deselect All" : "Tout désélectionner") : (isEN ? "Select All" : "Tout sélectionner");
    $(".toggle-all-btn").val(label);
  }

  $(document).on("click", ".toggle-all-btn", function (e) {
    e.preventDefault();
    var total = $("#timers-toggle a.toggle").length;
    var toggled = $("#timers-toggle a.toggle.toggled").length;
    var selectAll = !(total > 0 && toggled === total);

    var selectedTypes = [];
    $("#timers-toggle a.toggle").each(function() {
      var $toggle = $(this);
      var type = $toggle.data("type");
      if (selectAll) {
        $toggle.addClass("toggled");
        $(".type-" + type).removeClass("type-hidden");
        selectedTypes.push(type);
      } else {
        $toggle.removeClass("toggled");
        $(".type-" + type).addClass("type-hidden");
      }
    });

    // Stocke un marqueur explicite quand rien n'est sélectionné
    localStorage.setItem("timersTypes", selectAll ? selectedTypes : "__none__");
    updateToggleAllButtonLabel();
  });

  // Met à jour le libellé au rendu initial
  updateToggleAllButtonLabel();
}

/**
 * SCRIPT AGENTS DU PACTE
 */

function refreshAtUTC(hours, minutes, seconds) {
  var now = new Date();
  var then = new Date();
  var dayUTC = new Date();

  if (
    now.getUTCHours() > hours ||
    (now.getUTCHours() == hours && now.getUTCMinutes() > minutes) ||
    (now.getUTCHours() == hours &&
      now.getUTCMinutes() == minutes &&
      now.getUTCSeconds() >= seconds)
  ) {
    then.setUTCDate(now.getUTCDate() + 1);
  }

  then.setUTCHours(hours);
  then.setUTCMinutes(minutes);
  then.setUTCSeconds(seconds);

  var timeout = then.getTime() - now.getTime();
  setTimeout(function () {
    window.location.reload(true);
  }, timeout);
}

/**
 * INIT
 */

function _init_timers_toolbar_hide_bars() {
  var timersTypesRaw = localStorage.getItem("timersTypes");
  var timersTypes = null;
  var timersTypesHasSaved = false;
  if (timersTypesRaw) {
    if (timersTypesRaw === "__none__") {
      timersTypes = [];
      timersTypesHasSaved = true;
    } else {
      timersTypes = timersTypesRaw.split(",").filter(Boolean);
      timersTypesHasSaved = true;
    }
  }

  // Par défaut (pas d'enregistrement): tout visible
  if (!timersTypesHasSaved) {
    $(".timers-wrapper div[class*=type-], .timers-wrapper h2[class*=type-]").removeClass("type-hidden");
    return;
  }

  // Si une liste existe, masquer tout puis réafficher selon la sélection
  $(".timers-wrapper div[class*=type-], .timers-wrapper h2[class*=type-]").addClass("type-hidden");
  $.each(timersTypes, function (i, k) {
    if (k) {
      $(".timers-wrapper .type-" + k).removeClass("type-hidden");
    }
  });
}

function _init_timer() {
  var $timer = $("#main").find("div[data-timer]");

  if ($timer.length > 0) {
    $("#main div[data-timer]").each(function () {
      var $timer = $(this);

      if (typeof $timer.data("id") !== "undefined") {
        var tid = $timer.data("id"),
          inner = $timer.html(),
          ids = tid.split(","),
          html = "";

        // toolbar
        if (typeof $timer.data("toolbar") !== "undefined") {
          var karma_d = new Date(),
            karma_n = karma_d.getUTCDay();

          if (karma_d.getUTCHours() < reset_UTC_hour) {
            if (karma_n == 0) {
              karma_n = 6;
            } else {
              karma_n = karma_n - 1;
            }
          }
          if (document.URL.indexOf("/en/") >= 0) {
            var karma_s =
                typeof pact_agents[karma_n] !== "undefined"
                  ? pact_agents[karma_n].day
                  : "Error",
              karma_t =
                typeof pact_agents[karma_n] !== "undefined"
                  ? pact_agents[karma_n].loc
                  : "Unknown positions";

            html +=
              '<div class="timers-toolbar">' +
              '<div id="pact-div" title="' +
              karma_s.toLowerCase() +
              " locations - Vendor locations change every day at " +
              reset_UTC_hour +
              "h UTC (autorefresh), vendors' offered recipes change every day at dayli reset.\">" +
              '<span id="pact-span"><b><a href="https://www.lebusmagique.fr/en/pages/gw2-hearth-of-thorns/maitrises/le-reseau-des-agents-du-pacte.html">Pact Supply Network Agent </a></b></span></br>' +
              '<copy-button id="copy-button" target-text="' +
              karma_s +
              " # " +
              karma_t +
              '">' +
              '<img  src="https://www.lebusmagique.fr/medias/images/waypointicon.png" valign="bottom" width="20px" height="20px"/>' +
              " Copy waypoints" +
              "</copy-button>" +
              "</div><!-- #pact-div -->" +
              '<div class="pact-div clearfix"><input type="button" value="Hide titles" class="title-toggle btn btn-default btn-small btntimer"> ' +
              '<input type="button" value="Select All" class="toggle-all-btn btn btn-default btn-small btntimer" style="margin-left: 6px;"></div><!-- #titres-div -->';
          } else {
            var karma_s =
                typeof pact_agents[karma_n] !== "undefined"
                  ? pact_agents[karma_n].day
                  : "Erreur",
              karma_t =
                typeof pact_agents[karma_n] !== "undefined"
                  ? pact_agents[karma_n].loc
                  : "Positions inconnues";

            html +=
              '<div class="timers-toolbar">' +
              '<div id="pact-div" title="Positions du ' +
              karma_s.toLowerCase() +
              " - Reset à " +
              reset_UTC_hour +
              "h UTC (autorefresh de la page), l'inventaire change au reset quotidien.\">" +
              '<span id="pact-span"><b><a href="https://www.lebusmagique.fr/pages/gw2-hearth-of-thorns/maitrises/le-reseau-des-agents-du-pacte.html">Réseau d\'agents du Pacte </a></b></span></br>' +
              '<copy-button id="copy-button" target-text="' +
              karma_s +
              " # " +
              karma_t +
              '">' +
              '<img src="https://www.lebusmagique.fr/medias/images/waypointicon.png" valign="bottom" width="20px" height="20px"/>' +
              " Copier les points de passage" +
              "</copy-button>" +
              "</div><!-- #pact-div -->" +
              '<div class="pact-div clearfix"><input type="button" value="Masquer les titres" class="title-toggle btn btn-default btn-small btntimer"> ' +
              '<input type="button" value="Tout sélectionner" class="toggle-all-btn btn btn-default btn-small btntimer" style="margin-left: 6px;"></div><!-- #titres-div -->';
          }

          html += '<ul style="columns: 2;" id="timers-toggle">';

          var timersTypesRaw = localStorage.getItem("timersTypes");
          var timersTypes = null;
          var timersTypesHasSaved = false;
          if (timersTypesRaw) {
            if (timersTypesRaw === "__none__") {
              timersTypes = [];
              timersTypesHasSaved = true;
            } else {
              timersTypes = timersTypesRaw.split(",").filter(Boolean);
              timersTypesHasSaved = true;
            }
          }

          $.each(types, function (k, v) {
            if (timersTypesHasSaved) {
              var toggled = timersTypes.indexOf(k) >= 0 ? "toggled" : "";
            } else {
              // Par défaut: tout sélectionné
              var toggled = "toggled";
            }

            html +=
              '<li><a href="#!" data-type="' +
              k +
              '" class="toggle ' +
              toggled +
              '">' +
              v +
              "</a></li>";
          });
          html += "</ul><!-- #timers-toggle -->";

          html += "</div><!-- .timers-toolbar -->";

          refreshAtUTC(reset_UTC_hour, 0, 0);
          _init_timers_toolbar();
        }

        // timers pre-requisites
        if (document.URL.indexOf("/en/") >= 0) {
          html +=
            '<div class="timers-wrapper" id="event-wrapper">' +
            '<div class="event-limit" onclick="seeNextHour()" style="cursor: pointer">' +
            '<span class="event-limit-text" style="user-select: none;">Next hour</span>' +
            "</div>" +
            '<div class="event-pointer">' +
            '<span class="server event-pointer-time utc-auto-convert" style="user-select: none;"><strong>Server time</strong><span>00:00</span></span>' +
            '<span class="local event-pointer-time utc-auto-convert hour" style="user-select: none;"><strong>Local time</strong><span>00:00</span></span>' +
            '<span hidden class="local event-pointer-time" id="return-to-live-button" onclick="resetHour()" style="cursor: pointer"><span>Back to live</span></span>' +
            "</div>" +
            '<div class="spacer"></div>';
        } else {
          html +=
            '<div class="timers-wrapper" id="event-wrapper">' +
            '<div class="event-limit" onclick="seeNextHour()" style="cursor: pointer">' +
            '<span class="event-limit-text" style="user-select: none;">Heure suivante</span>' +
            "</div>" +
            '<div class="event-pointer">' +
            '<span class="server event-pointer-time utc-auto-convert" style="user-select: none;"><strong>Heure serveur</strong><span>00:00</span></span>' +
            '<span class="local event-pointer-time utc-auto-convert hour" style="user-select: none;"><strong>Votre heure</strong><span>00:00</span></span>' +
            '<span hidden class="local event-pointer-time" id="return-to-live-button" onclick="resetHour()" style="cursor: pointer"><span>Retour en temps réel</span></span>' +
            "</div>" +
            '<div class="spacer"></div>';
        }

        html += '<div id="event-timers-wrapper">';
        // timers (for each data meta event (see jsons above))
        $.each(ids, function (i, k) {
          k = k.trim();

          if (typeof window[k] !== "undefined") {
            var metaEvent = window[k];
            // var segmentimg = (typeof(metaEvent.img) !== 'undefined' ? '<a class="coffreheros-wrapper" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros'+ (metaEvent.chest_key != undefined ? ' '+metaEvent.chest_key : '') +'" data-placement="top" data-toggle="tooltip" onmouseover="this.src="https://www.lebusmagique.fr' + metaEvent.img + '";" src="https://www.lebusmagique.fr' + metaEvent.img + '" title="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" width="32px"/></a>' : '');
            var segmentimg = "";

            if (metaEvent.phases) {
              var offset = 0;
              var type =
                typeof metaEvent.type !== "undefined"
                  ? "type-" + metaEvent.type
                  : "";

              if (typeof $timer.data("notitle") == "undefined") {
                if (typeof metaEvent.name !== "undefined") {
                  if (typeof metaEvent.mode !== "undefined") {
                    html +=
                      '<h2 class="' +
                      type +
                      '">' +
                      '<span class="mw-headline" id="' +
                      metaEvent.name +
                      '">' +
                      '<a href="https://www.lebusmagique.fr/' +
                      metaEvent.link +
                      '" title="' +
                      metaEvent.name +
                      '">' +
                      metaEvent.name +
                      "</a>" +
                      "</span>" +
                      '&nbsp;<a data-ext-tooltip="Sans timer, les événements complétés se suivents les uns après les autres puis le méta se relance" href="#"><img src="https://www.lebusmagique.fr/medias/images/' +
                      metaEvent.mode +
                      '.png" width="28px" height="28px" ></a>' +
                      segmentimg +
                      "</h2>";
                  } else {
                    html +=
                      '<h2 class="' +
                      type +
                      '">' +
                      '<span class="mw-headline" id="' +
                      metaEvent.name +
                      '">' +
                      '<a href="https://www.lebusmagique.fr/' +
                      metaEvent.link +
                      '" title="' +
                      metaEvent.name +
                      '">' +
                      metaEvent.name +
                      "</a>" +
                      "</span>" +
                      segmentimg +
                      "</h2>";
                  }
                } else {
                  html += '<div class="spacer"></div>';
                }
              } else {
                html += '<div class="spacer"></div>';
              }

              html += '<div class="event-bar ' + type + '">';

              // for each phases of the meta event
              $.each(metaEvent.phases, function (i, metaPhase) {
                var segmentClass =
                  typeof metaPhase.class !== "undefined" ? metaPhase.class : "";
                var segmentLabel =
                  typeof metaPhase.link !== "undefined"
                    ? '<a href="/' +
                      metaPhase.link +
                      '" title="' +
                      metaPhase.name +
                      '">' +
                      metaPhase.name +
                      "</a>"
                    : metaPhase.name;
                var segmentLink =
                  typeof metaPhase.chatlink !== "undefined"
                    ? '<copy-button target-text="' +
                      metaPhase.name +
                      " - " +
                      metaPhase.chatlink +
                      '" id="copy-button"><img src="https://www.lebusmagique.fr/medias/images/waypointicon.png" width="15px" height="15px" valign="bottom" ></copy-button>'
                    : "";

                if (document.URL.indexOf("/en/") >= 0) {
                  var phaseSegmentimg =
                    typeof metaPhase.chest_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  var phaseSegmentimgWb =
                    typeof metaPhase.wb_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Daily reward chest : You get this chest once per worldboss, per day and per account" href="#"><img class="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  //V1var phaseSegmentimg = (typeof(metaPhase.chest_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><img class="coffreheros event'+ (metaPhase.chest_key != undefined ? ' '+metaPhase.chest_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                  //V1var phaseSegmentimgWb = (typeof(metaPhase.wb_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="#"><img class="coffreheros wb event'+ (metaPhase.wb_key != undefined ? ' '+metaPhase.wb_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Daily reward chest : You get this chest once per worldboss, per day and per account" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><span class="tier check achievement_'+ (metaPhase.ac_key != undefined ? metaPhase.ac_key : '') +'" style="background-image: url(https://www.lebusmagique.fr' + metaPhase.chest_img + '); background-size: 24px 20px;">&nbsp;</span></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="#"><img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                } else {
                  var phaseSegmentimg =
                    typeof metaPhase.chest_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  var phaseSegmentimgWb =
                    typeof metaPhase.wb_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Coffre de récompense quotidien : Vous obtenez ce coffre une fois par worldboss, par jour et par compte" href="#"><img class="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><span class="tier check achievement_'+ (metaPhase.ac_key != undefined ? metaPhase.ac_key : '') +'" style="background-image: url(https://www.lebusmagique.fr' + metaPhase.chest_img + '); background-size: 24px 20px;">&nbsp;</span></a>' : '');
                }

                if (typeof metaEvent.mode !== "undefined") {
                  html +=
                    '<div data-offset="' +
                    offset +
                    '" class="event-bar-segment ' +
                    segmentClass +
                    '" style="background:' +
                    metaPhase.bgcolor +
                    "; width:" +
                    (100 * metaPhase.duration) / 135 +
                    '%;" title="' +
                    metaPhase.name +
                    '">' +
                    "</span>" +
                    segmentLink +
                    phaseSegmentimg +
                    phaseSegmentimgWb +
                    '<span class="event-name">' +
                    segmentLabel +
                    "</span>";
                } else {
                  html +=
                    '<div data-offset="' +
                    offset +
                    '" class="event-bar-segment ' +
                    segmentClass +
                    '" style="background:' +
                    metaPhase.bgcolor +
                    "; width:" +
                    (100 * metaPhase.duration) / 135 +
                    '%;" title="' +
                    metaPhase.name +
                    '">' +
                    '<span class="event-time utc-auto-convert2"></span>' +
                    segmentLink +
                    phaseSegmentimg +
                    phaseSegmentimgWb +
                    '<span class="event-name">' +
                    segmentLabel +
                    "</span>";
                }

                html += "</div><!-- .event-bar-segment -->";

                offset += metaPhase.duration;
              });

              html += "</div><!-- .event-bar -->";
            }
          }
        });

        html += "</div><!-- .event-timers-wrapper -->";
        html += "</div><!-- .event-wrapper -->";

        $timer.html(html);

        if (typeof $timer.data("toolbar") !== "undefined") {
          _init_timers_toolbar_hide_bars();
          // Met à jour le libellé du bouton Select/Deselect All selon l'état courant
          try {
            var totalT = $("#timers-toggle a.toggle").length;
            var toggledT = $("#timers-toggle a.toggle.toggled").length;
            var allSel = totalT > 0 && toggledT === totalT;
            var labelT = allSel ? (isWebPageInEnglish() ? "Deselect All" : "Tout désélectionner") : (isWebPageInEnglish() ? "Select All" : "Tout sélectionner");
            $(".toggle-all-btn").val(labelT);
          } catch (e) {}
        }
      }
    });

    movePointerToHour(moment());
    updateTimes();
    autoConvertUTC2(document);
    pointerMoveIntervalId = setInterval(movePointerToHour, 10000, moment());
  }

  var achievements_api_key = localStorage.getItem("achievements_api_key");

  if (achievements_api_key) {
    $.ajax({
      type: "GET",
      url:
        "https://api.guildwars2.com/v2/account/mapchests?access_token=" +
        achievements_api_key,
    }).done(function (result) {
      $.each(result, function (index, value) {
        $(".coffreheros." + value)
          .parents(".coffreheros-wrapper")
          .addClass("check achievement_");
        $(".coffreheros." + value)
          .parent()
          .append('<i class="fa fa-check"></i>');
      });
    });
    // get worldbosses achievements
    $.ajax({
      type: "GET",
      url:
        "https://api.guildwars2.com/v2/account/worldbosses?access_token=" +
        achievements_api_key,
    }).done(function (result) {
      $.each(result, function (index, value) {
        $(".coffreheros.wb." + value)
          .parents(".coffreheros-wrapper")
          .addClass("check achievement_");
        $(".coffreheros.wb." + value)
          .parent()
          .append('<i class="fa fa-check"></i>');
      });
    });
    // get achievements
    // $.ajax({
    //   type: 'GET',
    //   url:'https://api.guildwars2.com/v2/account/achievements?access_token=' + achievements_api_key
    // }).done(function(result) {
    //   $.each(result, function(index, value) {
    //     $('.coffreheros.ac.'+value).parents('.coffreheros-wrapper').addClass('check achievement_');
    //     $('.coffreheros.ac.'+value).parent().append('<i class="fa fa-check"></i>');
    //   });
    // });
  }
}

function clearTimers() {
  $("#main").find("#event-timers-wrapper").html("");
}

function rewriteTimers() {
  clearTimers();
  var $timer = $("#main").find("div[data-timer]");
  if ($timer.length > 0) {
    $("#main div[data-timer]").each(function () {
      var $timer = $(this);
      var eventTimerWrapperDiv = $("#event-timers-wrapper");

      if (typeof $timer.data("id") !== "undefined") {
        var tid = $timer.data("id"),
          inner = $timer.html(),
          ids = tid.split(","),
          html = "";

        // timers (for each data meta event (see jsons above))
        $.each(ids, function (i, k) {
          k = k.trim();
          if (typeof window[k] !== "undefined") {
            var metaEvent = window[k];
            var segmentimg = "";

            if (metaEvent.phases) {
              var offset = 0;
              var type =
                typeof metaEvent.type !== "undefined"
                  ? "type-" + metaEvent.type
                  : "";

              if (typeof $timer.data("notitle") == "undefined") {
                if (typeof metaEvent.name !== "undefined") {
                  if (typeof metaEvent.mode !== "undefined") {
                    html +=
                      '<h2 class="' +
                      type +
                      '">' +
                      '<span class="mw-headline" id="' +
                      metaEvent.name +
                      '">' +
                      '<a href="https://www.lebusmagique.fr/' +
                      metaEvent.link +
                      '" title="' +
                      metaEvent.name +
                      '">' +
                      metaEvent.name +
                      "</a>" +
                      "</span>" +
                      '&nbsp;<a data-ext-tooltip="Sans timer, les événements complétés se suivents les uns après les autres puis le méta se relance" href="#"><img src="https://www.lebusmagique.fr/medias/images/' +
                      metaEvent.mode +
                      '.png" width="28px" height="28px" ></a>' +
                      segmentimg +
                      "</h2>";
                  } else {
                    html +=
                      '<h2 class="' +
                      type +
                      '">' +
                      '<span class="mw-headline" id="' +
                      metaEvent.name +
                      '">' +
                      '<a href="https://www.lebusmagique.fr/' +
                      metaEvent.link +
                      '" title="' +
                      metaEvent.name +
                      '">' +
                      metaEvent.name +
                      "</a>" +
                      "</span>" +
                      segmentimg +
                      "</h2>";
                  }
                } else {
                  html += '<div class="spacer"></div>';
                }
              } else {
                html += '<div class="spacer"></div>';
              }

              html += '<div class="event-bar ' + type + '">';

              // for each phases of the meta event
              $.each(metaEvent.phases, function (i, metaPhase) {
                var segmentClass =
                  typeof metaPhase.class !== "undefined" ? metaPhase.class : "";
                var segmentLabel =
                  typeof metaPhase.link !== "undefined"
                    ? '<a href="/' +
                      metaPhase.link +
                      '" title="' +
                      metaPhase.name +
                      '">' +
                      metaPhase.name +
                      "</a>"
                    : metaPhase.name;
                var segmentLink =
                  typeof metaPhase.chatlink !== "undefined"
                    ? '<copy-button target-text="' +
                      metaPhase.name +
                      " - " +
                      metaPhase.chatlink +
                      '" id="copy-button"><img src="https://www.lebusmagique.fr/medias/images/waypointicon.png" width="15px" height="15px" valign="bottom" ></copy-button>'
                    : "";

                if (document.URL.indexOf("/en/") >= 0) {
                  var phaseSegmentimg =
                    typeof metaPhase.chest_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  var phaseSegmentimgWb =
                    typeof metaPhase.wb_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Daily reward chest : You get this chest once per worldboss, per day and per account" href="#"><img class="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  //V1var phaseSegmentimg = (typeof(metaPhase.chest_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><img class="coffreheros event'+ (metaPhase.chest_key != undefined ? ' '+metaPhase.chest_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                  //V1var phaseSegmentimgWb = (typeof(metaPhase.wb_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="#"><img class="coffreheros wb event'+ (metaPhase.wb_key != undefined ? ' '+metaPhase.wb_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Daily reward chest : You get this chest once per worldboss, per day and per account" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><span class="check achievement_'+ (metaPhase.ac_key != undefined ? metaPhase.ac_key : '') +'" style="background-image: url(https://www.lebusmagique.fr' + metaPhase.chest_img + '); background-size: 24px 20px;">&nbsp;</span></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/amalgemstone"><span class="check achievement_'+ (metaPhase.ac_key != undefined ? metaPhase.ac_key : '') +'" style="background-image: url(https://www.lebusmagique.fr' + metaPhase.chest_img + '); background-size: 24px 20px;">&nbsp;</span></a>' : '');
                  //V0<img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Hero\'s Choice Chest : You get this chest and therefore an Amalgamated Gemstone once per map, per day and per account" width="24px"/></a>' : '');
                } else {
                  var phaseSegmentimg =
                    typeof metaPhase.chest_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros event' +
                        (metaPhase.chest_key != undefined
                          ? " " + metaPhase.chest_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  var phaseSegmentimgWb =
                    typeof metaPhase.wb_key !== "undefined"
                      ? '<a data-placement="top" class="coffreheros-wrapper event" data-ext-tooltip="Coffre de récompense quotidien : Vous obtenez ce coffre une fois par worldboss, par jour et par compte" href="#"><img class="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" height="20" src="https://www.lebusmagique.fr' +
                        metaPhase.chest_img +
                        '" title="coffreheros wb event' +
                        (metaPhase.wb_key != undefined
                          ? " " + metaPhase.wb_key
                          : "") +
                        '" width="24px"/></a>'
                      : "";
                  //V2var phaseSegmentimg = (typeof(metaPhase.chest_key) !== 'undefined' ? '<a data-placement="top" data-ext-tooltip="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event'+ (metaPhase.chest_key != undefined ? ' '+metaPhase.chest_key : '') +'" height="20" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="coffreheros event'+ (metaPhase.chest_key != undefined ? ' '+metaPhase.chest_key : '') +'" width="24px"/></a>' : '');
                  //V1var phaseSegmentimg = (typeof(metaPhase.chest_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros event'+ (metaPhase.chest_key != undefined ? ' '+metaPhase.chest_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" width="24px"/></a>' : '');
                  //V1var phaseSegmentimgWb = (typeof(metaPhase.wb_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="#"><img class="coffreheros wb event'+ (metaPhase.wb_key != undefined ? ' '+metaPhase.wb_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Coffre de récompense quotidien : Vous obtenez ce coffre une fois par worldboss, par jour et par compte" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><img class="coffreheros ac event'+ (metaPhase.ac_key != undefined ? ' '+metaPhase.ac_key : '') +'" data-placement="top" data-toggle="tooltip" height="20" onmouseover="this.src="https://www.lebusmagique.fr' + metaPhase.chest_img + '";" src="https://www.lebusmagique.fr' + metaPhase.chest_img + '" title="Coffre au choix du héros : Vous obtenez ce coffre et donc une Pierre précieuse amalgamée une fois par carte, par jour et par compte" width="24px"/></a>' : '');
                  //V0var phaseSegmentimgac = (typeof(metaPhase.ac_key) !== 'undefined' ? '<a class="coffreheros-wrapper event" href="https://www.lebusmagique.fr/pierreamalgamee"><span class="check achievement_'+ (metaPhase.ac_key != undefined ? metaPhase.ac_key : '') +'" style="background-image: url(https://www.lebusmagique.fr' + metaPhase.chest_img + '); background-size: 24px 20px;">&nbsp;</span></a>' : '');
                }

                if (typeof metaEvent.mode !== "undefined") {
                  html +=
                    '<div data-offset="' +
                    offset +
                    '" class="event-bar-segment ' +
                    segmentClass +
                    '" style="background:' +
                    metaPhase.bgcolor +
                    "; width:" +
                    (100 * metaPhase.duration) / 135 +
                    '%;" title="' +
                    metaPhase.name +
                    '">' +
                    "</span>" +
                    segmentLink +
                    phaseSegmentimg +
                    phaseSegmentimgWb +
                    '<span class="event-name">' +
                    segmentLabel +
                    "</span>";
                } else {
                  html +=
                    '<div data-offset="' +
                    offset +
                    '" class="event-bar-segment ' +
                    segmentClass +
                    '" style="background:' +
                    metaPhase.bgcolor +
                    "; width:" +
                    (100 * metaPhase.duration) / 135 +
                    '%;" title="' +
                    metaPhase.name +
                    '">' +
                    '<span class="event-time utc-auto-convert2"></span>' +
                    segmentLink +
                    phaseSegmentimg +
                    phaseSegmentimgWb +
                    '<span class="event-name">' +
                    segmentLabel +
                    "</span>";
                }

                html += "</div><!-- .event-bar-segment -->";

                offset += metaPhase.duration;
              });

              html += "</div><!-- .event-bar -->";
            }
          }
        });
        eventTimerWrapperDiv.html(html);
      }
    });
  }
}

function seeNextHour() {
  currentHour = currentHour == 22 ? 0 : currentHour + 2;
  window["changeMetaEventsAccordingToHour"](currentHour);
  $("#return-to-live-button").show();
  $(".local.event-pointer-time.utc-auto-convert").hide();
  rewriteTimers();
  movePointerToBase();
  updateTimesToHour(currentHour);
  autoConvertUTC2(document);
  clearInterval(pointerMoveIntervalId);
}

function resetHour() {
  currentHour = getCurrentHour();
  window["changeMetaEventsAccordingToHour"](currentHour);
  $("#return-to-live-button").hide();
  $(".local.event-pointer-time.utc-auto-convert").show();
  rewriteTimers();
  movePointerToHour(moment());
  updateTimes();
  autoConvertUTC2(document);
  pointerMoveIntervalId = setInterval(movePointerToHour, 10000, moment());
}

$(document).ready(function () {
  _init_timer();
  $(".title-toggle").click(function () {
    var thisElem = $(this);
    var titleElem = $(".timers-wrapper .mw-headline").parent();
    if (document.URL.indexOf("/en/") >= 0) {
      var btnText = "Hide titles";
      if (thisElem.hasClass("no-titles")) {
        titleElem.fadeIn("fast");
        thisElem.removeClass("no-titles");
      } else {
        titleElem.fadeOut("fast");
        thisElem.addClass("no-titles");
        btnText = "Show titles";
      }
    } else {
      var btnText = "Masquer les titres";
      if (thisElem.hasClass("no-titles")) {
        titleElem.fadeIn("fast");
        thisElem.removeClass("no-titles");
      } else {
        titleElem.fadeOut("fast");
        thisElem.addClass("no-titles");
        btnText = "Afficher les titres";
      }
    }

    thisElem.val(btnText);
  });

  // Revenir au live en cliquant sur l'heure affichée quand on est en preview
  $(document).on("click", ".event-pointer-time", function () {
    if (typeof isInPreviewMode === "function" && isInPreviewMode()) {
      resetHour();
    }
  });
});
