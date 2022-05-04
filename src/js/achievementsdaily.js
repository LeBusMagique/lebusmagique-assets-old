var gw2_api_url = 'https://api.guildwars2.com/v2';
if(document.URL.indexOf("/en/") >= 0){
var lang = 'en';
var achievementsdailytips = achievementsdailytipsen ;
} else {
  var lang = 'fr';
  var achievementsdailytips = achievementsdailytipsfr ;
};

function loadAchievementsDaily( type ) {
  $('#today-content').html('<i class="fa fa-spinner fa-spin fa-fw"></i> <span>Chargement en cours...</span>');

  $.getJSON(gw2_api_url+'/achievements/daily', function(data) {

    var list = [];
    var names = [],
        requirements = [],
        icons = [],
        achievements = [],
        tiers = [],
        duplicates = [];

    $.each(data, function(i, j) {
      $.each(j, function(k, l) {
        list.push(l.id);
      });
    });

    var ids = list.join(',');
    var high_level = 80;
    var account_access = '';

    $.getJSON(gw2_api_url+'/achievements?lang='+lang+'&ids='+ids, function(d) {
      var cueilleur = 0;
      var expert = 0;
      var bucheron = 0;
      var miniDonjon = 0;
      var donjon = 0;
      var amateur = 0;
      var mineur = 0;

      $.each(d, function(m, n) {
          names[n.id] = n.name;
          requirements[n.id] = n.requirement;
          icons[n.id] = n.icon;
          tiers[n.id] = n.tiers;

          if(n.name.startsWith('Cueilleur')) {
            if(cueilleur > 0) {
              duplicates.push(n.id);
            }
            cueilleur++;
          }

          if(n.name.startsWith('Amateur')) {
            if(amateur > 0) {
              duplicates.push(n.id);
            }
            amateur++;
          }

          if(n.name.startsWith('Expert')) {
            if(expert > 0) {
              duplicates.push(n.id);
            }
            expert++;
          }

          if(n.name.startsWith('Bûcheron quotidien')) {
            if(bucheron > 0) {
              duplicates.push(n.id);
            }
            bucheron++;
          }

          if(n.name.startsWith('Mini donjon')) {
            if(miniDonjon > 0) {
              duplicates.push(n.id);
            }
            miniDonjon++;
          }

          if(n.name.startsWith('Manoir') || n.name.startsWith('Catacombes')) {
            if(donjon > 0) {
              duplicates.push(n.id);
            }
            donjon++;
          }

          if(n.name.startsWith('Mineur quotidien')) {
            if(mineur > 0) {
              duplicates.push(n.id);
            }
            mineur++;
          }
      });

      $.each(data, function(i, j) {
        $.each(j, function(k, l) {
          var id = data[i][k]['id'];
          data[i][k]['name'] = names[id];
          data[i][k]['icon'] = icons[id];
          data[i][k]['requirement'] = requirements[id];
          var quantity = requirements[id].match(/\s\s+/ig);
          if(quantity) {
            $.each(quantity, function(qk, qv) {
              data[i][k]['requirement'] = data[i][k]['requirement'].replace(/\s\s+/, ' ' + tiers[id][qk]['count'] + ' ');
            });

          }

          data[i][k]['tip'] = achievementsdailytips[id];

          if(duplicates.indexOf(id) >= 0) {
            var lvlDuplicate = ' level-duplicate';
          } else {
            var lvlDuplicate = '';
          }

          if(high_level) {
            if(high_level >= data[i][k].level.min && high_level <= data[i][k].level.max) {
              data[i][k]['display_level'] = 'level-show' + lvlDuplicate;
            } else {
              data[i][k]['display_level'] = 'level-hide' + lvlDuplicate;
            }
          }

          if(account_access) {
            var required_access = data[i][k].required_access;

            if(required_access.indexOf(account_access) >= 0) {
              data[i][k]['display_access'] = 'access-show';
            } else {
              data[i][k]['display_access'] = 'access-hide';
            }
          }

        });
      });

      achievements['achievements'] = data[type];


      if(type == 'pve') {
        achievements['title'] = 'Succès JcE quotidien';
      } else if(type == 'pvp') {
        achievements['title'] = 'Succès JcJ quotidien';
      } else if(type == 'wvw') {
        achievements['title'] = 'Succès McM quotidien';
      } else if(type == 'special') {
        achievements['title'] = 'Succès spéciaux quotidien';
      }

      var source   = $("#daily-tpl").html();
      var template = Handlebars.compile(source);
      var html    = template(achievements);
      $('#today-content').html(html);

      achievements_done();

    });

  });
};

function loadAchievementsTomorrow( type ) {
  $('#tomorrow-content').html('<i class="fa fa-spinner fa-spin fa-fw"></i> <span>Chargement en cours...</span>');

  $.getJSON(gw2_api_url+'/achievements/daily/tomorrow', function(data) {

    var list = [];
    var names = [],
        requirements = [],
        icons = [],
        achievements = [],
        tiers = [],
        duplicates = [];

    $.each(data, function(i, j) {
      $.each(j, function(k, l) {
        list.push(l.id);
      });
    });

    var ids = list.join(',');
    var high_level = 80;
    var account_access = '';

    $.getJSON(gw2_api_url+'/achievements?lang='+lang+'&ids='+ids, function(d) {
      var cueilleur = 0;
      var expert = 0;
      var bucheron = 0;
      var miniDonjon = 0;
      var donjon = 0;
      var amateur = 0;
      var mineur = 0;

      $.each(d, function(m, n) {
          names[n.id] = n.name;
          requirements[n.id] = n.requirement;
          icons[n.id] = n.icon;
          tiers[n.id] = n.tiers;

          if(n.name.startsWith('Cueilleur')) {
            if(cueilleur > 0) {
              duplicates.push(n.id);
            }
            cueilleur++;
          }

          if(n.name.startsWith('Amateur')) {
            if(amateur > 0) {
              duplicates.push(n.id);
            }
            amateur++;
          }

          if(n.name.startsWith('Expert')) {
            if(expert > 0) {
              duplicates.push(n.id);
            }
            expert++;
          }

          if(n.name.startsWith('Bûcheron quotidien')) {
            if(bucheron > 0) {
              duplicates.push(n.id);
            }
            bucheron++;
          }

          if(n.name.startsWith('Mini donjon')) {
            if(miniDonjon > 0) {
              duplicates.push(n.id);
            }
            miniDonjon++;
          }

          if(n.name.startsWith('Manoir') || n.name.startsWith('Catacombes')) {
            if(donjon > 0) {
              duplicates.push(n.id);
            }
            donjon++;
          }

          if(n.name.startsWith('Mineur quotidien')) {
            if(mineur > 0) {
              duplicates.push(n.id);
            }
            mineur++;
          }
      });

      $.each(data, function(i, j) {
        $.each(j, function(k, l) {
          var id = data[i][k]['id'];
          data[i][k]['name'] = names[id];
          data[i][k]['icon'] = icons[id];
          data[i][k]['requirement'] = requirements[id];
          var quantity = requirements[id].match(/\s\s+/ig);
          if(quantity) {
            $.each(quantity, function(qk, qv) {
              data[i][k]['requirement'] = data[i][k]['requirement'].replace(/\s\s+/, ' ' + tiers[id][qk]['count'] + ' ');
            });

          }
          data[i][k]['tip'] = achievementsdailytips[id];

          if(duplicates.indexOf(id) >= 0) {
            var lvlDuplicate = ' level-duplicate';
          } else {
            var lvlDuplicate = '';
          }

          if(high_level) {
            if(high_level >= data[i][k].level.min && high_level <= data[i][k].level.max) {
              data[i][k]['display_level'] = 'level-show' + lvlDuplicate;
            } else {
              data[i][k]['display_level'] = 'level-hide' + lvlDuplicate;
            }
          }

          if(account_access) {
            var required_access = data[i][k].required_access;

            if(required_access.indexOf(account_access) >= 0) {
              data[i][k]['display_access'] = 'access-show';
            } else {
              data[i][k]['display_access'] = 'access-hide';
            }
          }

        });
      });

      achievements['achievements'] = data[type];


      if(type == 'pve') {
        achievements['title'] = 'Succès JcE quotidien';
      } else if(type == 'pvp') {
        achievements['title'] = 'Succès JcJ quotidien';
      } else if(type == 'wvw') {
        achievements['title'] = 'Succès McM quotidien';
      } else if(type == 'special') {
        achievements['title'] = 'Succès spéciaux quotidien';
      }

      var source   = $("#tomorrow-tpl").html();
      var template = Handlebars.compile(source);
      var html    = template(achievements);
      $('#tomorrow-content').html(html);

    });

  });
};


function loadAchievementsCategory(catid) {
  $('#today-content').html('<i class="fa fa-spinner fa-spin fa-fw"></i> <span>Chargement en cours...</span>');

  $.getJSON(gw2_api_url+'/achievements/categories/'+catid+'?lang='+lang, function(data) {

    var list = data.achievements;
    var icon = data.icon;
    var title = data.name;
    var data = [];

    var ids = list.join(',');

    $.getJSON(gw2_api_url+'/achievements?lang='+lang+'&ids='+ids, function(d) {
      $.each(d, function(m, n) {
        if(typeof(n.icon) !== "undefined") {
          icon = n.icon;
        }

        var quantity = n.requirement.match(/\s\s+/ig);
        if(quantity) {
          $.each(quantity, function(qk, qv) {
            n.requirement = n.requirement.replace(/\s\s+/, ' ' + n.tiers[qk]['count'] + ' ');
          });

        }

          data[m] = { "id":  n.id, "name": n.name, "icon": icon, "requirement": n.requirement };
          data[m]['tip'] = achievementsdailytips[n.id];
      });

      data = {"category": data, "id": catid, "title": title, "icon": icon};

      var source   = $("#daily-category-tpl").html();
      var template = Handlebars.compile(source);
      var html    = template(data);
      $('#today-content').html(html);

      achievements_done();

    });

  });

};

function loadCustomsDaily() {
  $('#today-content').html('<i class="fa fa-spinner fa-spin fa-fw"></i> <span>Chargement en cours...</span>');

  var achievements = {
    title: "Tâches que vous pouvez réaliser quotidiennement",
    achievements: [
      {
        id: 900001,
        name: "(Farm) Caches des Lanciers du Soleil",
        tip: achievementsdailytips[900001]
      },
      {
        id: 900002,
        name: "(Farm) Tas de graines de lin de l'Orée d'émeraude, des Profondeurs verdoyantes et du Mont Draconis",
        tip: achievementsdailytips[900002]
      },
      {
        id: 900005,
        name: "(Craft) Morceau de mithrillium",
        tip: achievementsdailytips[900005]
      },
      {
        id: 900006,
        name: "(Craft) Bobine de fil épais de cuir élonien",
        tip: achievementsdailytips[900006]
      },
      {
        id: 900007,
        name: "(Craft) Cristal de quartz chargé",
        tip: achievementsdailytips[900007]
      },
      {
        id: 900008,
        name: "(Craft) Boule de résidu d'esprit ancestral",
        tip: achievementsdailytips[900008]
      },
      {
        id: 900009,
        name: "(Craft) Bobine de fil de soie à tisser",
        tip: achievementsdailytips[900009]
      },
      {
        id: 900010,
        name: "(Récolte) Instance personnelle",
        tip: achievementsdailytips[900010]
      },
      {
        id: 900011,
        name: "(Récolte) Hall de guilde : Précipice perdu, Caverne dorée et Refuge de Chassevent",
        tip: achievementsdailytips[900011]
      },
      {
        id: 900014,
        name: "(Farm) Réseau des agents du Pacte",
        tip: achievementsdailytips[900014]
      },
      {
        id: 900015,
        name: "Utilisez tous vos convertisseurs de matériaux",
        tip: achievementsdailytips[900015]
      },
      {
        id: 900016,
        name: "Tuez l'Œil de Zhaïtan au Détroit de la dévastation",
        tip: achievementsdailytips[900016]
      },
      {
        id: 900017,
        name: "Tuez la chef d'Oursefol aux Champs de Ruine",
        tip: achievementsdailytips[900017]
      },
      {
        id: 900018,
        name: "Tuez Rendhak le Fou au Plateau de Diessa",
        tip: achievementsdailytips[900018]
      },
      {
        id: 900019,
        name: "Acheter les 15 clés de brumebois quotidiennnes",
        tip: achievementsdailytips[900019]
      },
      {
        id: 900020,
        name: "Chasseur de trésor englouti, du sang dans l'eau : Tuer 10 kraits en 24h",
        tip: achievementsdailytips[900020]
      },
      {
        id: 900021,
        name: "Tempête de Dragon",
        tip: achievementsdailytips[900021]
      },
      {
        id: 900022,
        name: "Marionnette détraquée",
        tip: achievementsdailytips[900022]
      },
      {
        id: 900023,
        name: "End of Dragons : Poisson rare quotidien",
        tip: achievementsdailytips[900023]
      },
      {
        id: 900024,
        name: "End of Dragons : Écrit sur le Trépas du dragon quotidien",
        tip: achievementsdailytips[900024]
      },
      {
        id: 900050,
        name: "Autre",
        tip: achievementsdailytips[900050]
      },
    ]


  };

  var source   = $("#custom-tpl").html();
  var template = Handlebars.compile(source);
  var html    = template(achievements);
  $('#today-content').html(html);

  achievements_done();
};

function achievements_done() {
  var done_today = getConfig('achievements_done_today');
  var done_list = getConfig('achievements_done_list');
  var date = new Date();
  var today = date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate();

  if(done_today && done_today != today) {
    setConfig('achievements_done_today', today);
    deleteConfig('achievements_done_list');
  } else if(done_today && done_list) {
    var done_list = done_list.split(',');
    $.each(done_list, function(i, j) {
      $('.achievement.achievement-'+j).addClass('checked');
    });
  } else {
    setConfig('achievements_done_today', today);
    deleteConfig('achievements_done_list');
  }
};

function setConfig(key, value){
  if(typeof(value) !== 'string') {
    value = JSON.stringify(value);
  }
  localStorage.setItem(key, value);
  return;
};

function getConfig(key) {
  return localStorage.getItem(key);
};

function deleteConfig(key) {
  if(getConfig(key)) {
    localStorage.removeItem(key);
  }
};

$(document).on("click",'#today-menu a[data-daily]', function(e){
  e.preventDefault();

  var daily = $(this).data('daily');

  $('#today-menu li.active').removeClass('active');
  $(this).parent().addClass('active');

  loadAchievementsDaily(daily);
});

$(document).on("click",'#today-menu a[data-custom]', function(e){
  e.preventDefault();

  $('#today-menu li.active').removeClass('active');
  $(this).parent().addClass('active');

  loadCustomsDaily();
});

$(document).on("click",'#tomorrow-menu a[data-daily]', function(e){
  e.preventDefault();

  var daily = $(this).data('daily');

  $('#tomorrow-menu li.active').removeClass('active');
  $(this).parent().addClass('active');

  loadAchievementsTomorrow(daily);
});

$(document).on("click",'#today-menu a[data-category]', function(e){
  e.preventDefault();

  var category = $(this).data('category');

  $('#today-menu li.active').removeClass('active');
  $(this).parent().addClass('active');

  loadAchievementsCategory(category);
});

$(document).on("click",'dl.achievement.level-show dt', function(){
    var dl = $(this).parent();
    var id = dl.data('id');
    var done_list = getConfig('achievements_done_list');

    if(dl.hasClass('checked')) {
      done_list = done_list.split(',').map(Number);
      done_list.splice(done_list.indexOf(id), 1);
      if(done_list.length > 0) {
        setConfig('achievements_done_list', done_list.join());
      } else {
        deleteConfig('achievements_done_list');
      }
    } else {
      if(!done_list) {
        setConfig('achievements_done_list', id);
      } else {
        setConfig('achievements_done_list', done_list+','+id);
      }
    }

    dl.toggleClass('checked');
});

$(document).ready(function() {
  loadAchievementsDaily('pve');
  loadAchievementsTomorrow('pve');
});
