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
        name: "<img alt=\"\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAAEEfUpiAAAMWXpUWHRSYXcgcHJvZmlsZSB0eXBlIGV4aWYAAHjarZhrkts4EoT/4xR7BAKFwuM4KDwi9gZ7/P0KUrfd9njG3ljL3WRTFAhUZmUmFPZ//n3Cv/gnUp6QtbbSS3n4l3vuaXDSnte/fn/HJ9/f9196v8XfX66HzzcSl4SjvP6s433/4Lp++8DHM6J9vR7a+53U3gPF58ujxZ/s5+v7SXI9va7H/B6o79dJ6a1+P1V7DzTfN96pvH/y57ReB/87fLlQqdJSHiQpbYny3N/tNQPxnyiDY+V3ksZ9UQrnUWrgoJLeg1GQL8v7OD7P9wX6UuSPs/Bj9T/Pfih+Gu/r8kMty7tGnPzlG1F/uC6fj0nfP1g+Z5S+vrH7Yz8t5/1zzmrn7NfqRi5UtLwZdYsdP4bhRgbJcj9WeFV+lPN6X51Xe8YzgXw9kwca5z0mUDkh5rjiiCfue5xxMsWcdqocU5oA5dea1NTTFMcp+yueVKXLkgZ+M+0gwuX0OZd4n9vv82ZsPHlFbk2RwSIf+eUr/N2bf/IK50wvUXzaZ62YV3JmMQ1Hzn9zF4DE88ZNb4E/Xm/4n+/4A1VBUG+ZGwscj72GMI3fuCUXZ+E+5fhqoRjqeg9AiXi2MpkoIPCUKBpLfGpKNUbq2ABoMPMkORkIRNW0mGTK6FEKNdEyPJvP1HjvTZpK8stoE0Ao3VTBpssArJwV/tTc4NBQ0ayqRau2oF1HkZKLllJqcZEbVWquWkuttdVeR5OWm7bSamutt9FTFzRQe+m1t977GCkMHjQYa3D/4IolE8umVqxas25jQp+Zp84y62yzz7HSkoVMrLLqaquvsWPYKMXOW3fZdbfd9zhw7cjJR0859bTTz/hE7Y3qT68/QC2+UUsXKb+vfqLG1VDrxxDR5UQdMxBLOYJ4dQQgdHLMnhZzTo6cY/b0RFNoYpLq2IQVHTEgzDsmPfETu2/I/RZuQdtv4Zb+Cbng0P0/kAtA9zNuf4Hacp+bF7FXF3pNH6H7eH+3EVIbbmrjT49GaVixirWeNebgncfRKN3jJxr/t2P4+xuKaelL21jFDS5RaTtZKKcZLVv16KpRq+xQipUkPS1kNlO5VXmDt/IYVK0+0+Ka55QK4Q/qnQS0zWyMng9aqq1bzTJDLwb8p86x67C+gX1O6kwN2z6b/3K8ohhbsqXJYNMG9mhVZZ1R29rVjgU7zcGMTBRqNR7f23tl808wCB8nprsPaLuZWyE0jb1K11sEjUPKHnUasxM5pXO2T90GV3IVyJRXUBu7JIhXE44Ef6weBHA9CrWpRpuMsEoabT2sgfGKaI/eG8eBmMxgc1MwSgtL4cDeENXPgGiMNVsvTdM4AkPz4XF7lBqtY2U6bBoifeQZW4qth4G81Nw7eRKfQDCc88+s4y64z0PL/0mN7tHWLDaPHwcAt0zXwwGpU/V0BMIBREaEVqelB2QpNNa0rOGkPmEWzKuldxVXlz20UtJCVVIZkQYdfZtXzjZluPPVsVsZWwuTKPnEAB6tJpwFhCqlsK2xwuPZHIMIg+OYOjRBPAY0240qM1yJywViwpKRdgmC2mxu8EXxiLkH8mBwDbNnbsdLGtERwO0QdiENu7QzJuGPD7V9yzJn2ASVW6PnV8e0l8o42inJWB1yH5UpZHPIe4p473g8fqhQrcxSYKGXSBAosHsViUl22KClaraUujEsS8vbZEOOpFloJZorzDUMC55nWxsj84Q9EXQK0aAazdR3W7pn1JMaj+KPd6mK9l7U6Epb6wTktfa+11UnpDDTraQReh/OI8y0Z6np6FhaQG6jEw8TTrum6fMsm0npkLByiqBDbywHb++oG6XYtAdokhktM5uKCpcltMGA9DK66UQk8kr2Fi8n5C+KLNTGnGGbOm8bjtsqLj4b3lD1Koi7HdeSM0Pk/mQteS+Zl4lnV2rO7aCE+guNhM3ctmKc4pK0s5YZD15TeZSdzowSyubSUVlZ9c5ngIg4OKSZBRN1UVhAnfAR6WxWGdsGIJIejr7mP3KgCgO5RYUJttS6wRhsG+GB0CUeOOAVAQe4ak5lXXPT2yyiL4wdfhj2GsbEPzbqmczy6M3MP4Zez80Iug3mL4XIuC9VGYmQvqrMWKCVOYLXCHeoD8ThE3XhDnTAFY8Ht/qVZkCEOby/Oith5DrPynuGYW1j2HC2khYboRDDv0U25K2q6zl2MVnnAz8LdqRXoIYaNiDxjX/I3/BHfEGZZT7D8UMx52kbyy/e6kqjERcgt5vVksqaSpHUF6vXFLAYKtAp1Sib5Wd7jkszjoMsKbjxUSaxYuWjSxnqQd+3rYtr7Ip5IXEB+VPIy7YEJ4JD3ItR+jClGmRqWILBYl8MOonmkHygNFV8UbqV+Pb+5578yRGHghkLmcSa876rDMVdAKrTjqCB9j2Ai+BAXXoZ02kHhW4gDdrYR0Z4ZcTOMBWCrJUmbO01wCFi+cgTEmA2RKn7JBSBI53gkaHP1ba7+Lx1ebyNqJMllB424p9Dw3QhJe1wnZ5DOtU69YW2s6PyMGAVD4GaMUwR5gM/imCJWJ6bIGlw9waPiGq09ZW1Td8BHhxqh10h0yhkwb1gL/qUMFk8khASZbqWo4n36bRWdKe1mQggr0r6lrENr8SLysjek9eiRi5s/OB3GtFriOHCXzpagCksDYbBocRD6O5sVwlnd1OXRg3GK75QyOJGwsSQG48ZiQgMufIaraLGfQZ0yllMgPUtRSNDYTtEq07iz+MUmEs7Kh7lB2ckwbZuduPYr7/voWkUDYR7JfbCOaxAUwU89AxF9kBBANCKEWKapH2iRIxY7RlxEdE72A5aBuOM2gNK16uZ+zsLIyZ5sRSOAwdxprveqScNNg8wm8w0kBdkiOgCc7C5ucCqs/GDBGBMZEOPk+IcvBszLXuwBYTQYzB7B7xgkXNkGDJOq1Nx6onSsYFElYOLHNYwp3ei3wkgpFhKyT6GmcAmIWUxYIeuichKMMovovNonNK1TnpwgyoJcrFnwFuNnWxZHsY36yTB7CyNnexxMynoFXlNj8eKzWZE6Cpy2gSj4ITiExkxjcCrlYl7AOre6Z5GMhl5obLw5bwCHbsfctNKO78VgKq08NHStIFbKRWiFY09EgYsuuPsxPAxIwwh1i2ax5Foq7J9aZ5amaHfGDxXgtJE9Jgz6dMxatGJucwTs71ag2HTLG7IzjDkgmACsM6V0iPej+CzYI8/2C9FzF6UtRNJD39DeVxXikBhfAephUs2190JCE5CLKUgxAryUWME2uDKTz12EzwFQiRRZ9RS5fgfdP2i3mDtCkKLkzcYg45w0dwh+arbJn5RWdaDq7HpnW4rb6Rc8/khQNRYXaHpmu1tAkgIPzyaZLhw++tx8fPd4fJEiELmaBeE3MfPW6bq1Pe+UKQfYboaxaaGBJbv9FxboBnw0s8eT5n2jfxs59jCIwqc3v5u0UWyH68oE6nMMrDyQ+0L6QEhw+M8+KGdBDtx55qusJh8dR4acYyGiXca3rvPwt4xs8XSSJDsCQiX0A7n5IEslc0YDy9YEbOa8u4bijB96DHbDd0YhF5xZ61hyQNceCm3e1/vdigA78M1jG3d6E7pkL+KRh8iLns4xQUy0/IC86zWR5guNyyUYJsaAclL8KiHO0ZKaPlvbmzD411qLpzUYPnXDzwSZ/Bd1ty+rwAcNB39G/KhenG9XMcT0oE9bIOCS1qWeAvMyhGKHR8DV1oWYXNeU0YuuhFAG/yS7Wfx0E4p6cHJ38SkQJjZ0sgPRAZ3LW72QKH+bQMt5vLCBN14kVdGFB5FjFiTDlVPfxCyu7CBHvsLIZlKRxKFNLJwMpY53hZVXaj/sVLhZ97y+FldNddN4PQEjuGyN9jMJ2cUsZnO7ldGPOX7V6oh09cqyKHcDZg5ZeDo09GKU7u3KUNQCFIVJCcjGKgQn82/XmD3cNiZ4wUBnxf0b3s5UdxJ2wiU7Nmjm7ljt1P05sSszXdDdBYfGUaf0wS+iSHh4bSefxkTckdfAM9A3PprqQoNUYvfCU7hHxKV53jO1fPBcC616xK8Ik0L05bLLTcEdooLoWXTRUWhk4u8fwlF5qIoPT8kTdKOVxhm0p1kFkyN9E5+UI/3UFPGCHQ+EWRuaIAN1cdRYEtM49tOAiFPrk9twvZt7c3GGGW8pOjOw29gh//9G6Ovxx8Hou/vLpNARSpiu7C/D05/8zVC+PmNg+PA1P8CBl7dOshlGP8AAAGFaUNDUElDQyBwcm9maWxlAAB4nH2RPUjDQBzFX1NLRaoidhDpkKE6WRAVcZQqFsFCaSu06mBy6YfQpCFJcXEUXAsOfixWHVycdXVwFQTBDxA3NydFFynxf0mhRYwHx/14d+9x9w4QGhWmml3jgKpZRjoRF3P5FTH4iiAi6MMAAhIz9WRmIQvP8XUPH1/vYjzL+9yfo1cpmAzwicSzTDcs4nXi6U1L57xPHGZlSSE+Jx4z6ILEj1yXXX7jXHJY4JlhI5ueIw4Ti6UOljuYlQ2VeIo4qqga5Qs5lxXOW5zVSo217slfGCpoyxmu04wggUUkkYIIGTVsoAILMVo1UkykaT/u4R92/ClyyeTaACPHPKpQITl+8D/43a1ZnJxwk0JxIPBi2x8jQHAXaNZt+/vYtpsngP8ZuNLa/moDmPkkvd7WokdA/zZwcd3W5D3gcgcYetIlQ3IkP02hWATez+ib8sDgLdCz6vbW2sfpA5ClrpZugINDYLRE2Wse7+7u7O3fM63+fgA+nHKSisuLpgAAAAZiS0dEAAAAAAAA+UO7fwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAAd0SU1FB+UHHA4SASffeekAAAluSURBVFjDtZV5cFX1Fcc/v7u9/eUlLwskkARCIAQIxrBXEUREsSAurVIEKkIrbtOCHbBip7Uz2Lq0UhQ33KaOjhYEFNQqCCIIhEWWKIEACWtClpeE9/K2+9799Y8mFAMK1fH7x537O/ee3znnezb4H8TZR0nLUWmzp3HohttBpKe+B+CZ/DNZuGSF/O9vdod033GXKQOtOudBpKU8nP/uP2Xp1h2yQ3Y18BPviDFSycppFxqG1AuKZIfVDszpf2yfLF6zXhZv2iEB/zkXiymO8WNiABlz58r+FZVy8Lp9ElirAThGlL2oO226VVoiW9auxdGrHw2VBwAx4hs20u7+jYzGIH3ETRybdZUGJLlkFLy5RPYv3yIHbN4pPaOuk9/4mPP6UlnSdkKm3jvTGhprk8Org1LxeGec/cE+duRekZleB9Bj2Tuyz2OLZM7kO2UH/SHADZA+a7pUNQ+G5qNh9XJSJ4wNCiDdM+m6hmRjAFv3PJTuOdicXdAsOPbo/Gc7rOTaBg+XQjdk+oKFUumWK4HNnQO5WysblkxbsEgCj3yjDi6AyRlz57xqePyG0a8vwU/Wicalz9diJfsBzXQupHMwY3Cw/uWGlcvRnQ4SZhyJG7srBdVwEq+qpWbhQ5injp5vOOXhuZW9t62XfQJVMnfla1IfPsQCXu+/baMcZrbJkW0xObK5RY6tC0ktt0BeLISz6c+4d3aTnrQwMnsQqqgg+/Z7qJhxA8JukGw8/XMAlIJeVWp+dwkcEW63KXQ9KTQ95uw/UNqHj5AZ06dK4Uuxsh74k/QMGyeFqsvUG2+y1FR/QgOwDh8qBDT/9Flm29HqpGXXFM/ocQY1R3BPuhnd7Sb0dbWIhxvJnDefxN9JNq9auRvkmAuFsEgrG/KAVV+Pmp4t3TfcJCKfb8BRVIqel0f972etASYC1nfFLoBM4C8oyufAUmAkPwYuFIJQu+dXZP76rmJHfi9pxZLi1OK/Ye7bs1Qmk7MudkGfrEd++0X69GlpelLhzN5qnJkZaE43tW+8yelFf60ABpyroJ576Pbck7Vp14x1232pBL/YhLAsrGgboQMH6P6r+4kdOZEZrty7Eag53wMh2gY0nXDK1gb0vFyqJk6RRS88K0RaBoTCGBGdZG0D5aMHYYWDZ/WUDk9KzpxwnnzyKWIulcbVqwmt+ahyR07PLYomcfr8oMXwFOZQ9u4KgHvP40Ir6rkFIRr0EYOPAAPb5bf2XvmGLGtukSWbdslxgTY5cNFbsuvUmRJwXjRF9uEjGnsseUoO3LJRdpt5jxywcpvs/ccXJGCpXbLjgFtxjBsvgdWddG3C413r7Ffgjx46RdPbq2hc/ykyHCLwxQa0VL/AMFSEeFGL/PuDMvsVw3ZGN2+TCLFF8fmGyXjMEp4UNf51DWZ6gHjlUdLG3kr0VB2te7ej+P0oqWmKiMcu62BzlHP82PXm4aNYibjpGDpUEdGoGg+04MjOwjtkJK6hg0kcOorizKDqwZlY1YfrgMKOOqgRqVk5qmErk6qR8F45SheZOdjyeuK+6lpipxs58eA8jIJ+RI8fwpadHw5/Wb4YKT/uXIn7tcK+RcLtJHniBGpeAb6J4xNtFVXCOnVKRYKjtFQ2P/P4W8CUc+ugA/3V7nkBoapgc2IvKiH21WHNSOmiWqEYjrKhND/zuAHc8Z3NpF91fZtiRR3JaMJKGTtRsXuzCWxeS+T9VzOBhkvt1FLgNZGZUwP8AnBcajt/F2xAf6BU8Xj7WaGgHynbgDqEcCDlh+0bKfFD5smFMNsYPmiJ5vCSMn50wjPyStVZcJkgmsRQJJG2CIRaiVbsJ7R9Jy1bNxP9svwzGY/dBtQD8vs44FLyu63qNud3V7tGlwqtaw7hHeXYsrrSunYL9uI+aPZULKFiSImZlLizc0BohPbsoX7lKtrKP8esOfQhcCNgXvJEBabZRg1b0Hvx4l54bdhcaShuFcwELdu3ozrsKJ401BQfNnRQdcymM4Srj2BP64qm+dCzc2j94D2Ovvg00X27mqUZvwVY39mY1umspC24b5utsE9ZxsRJQrHbQbOInq5DaDYS9WeofXM5obeXh2UwqqbdPzve64nHPELVsfn9+IqKsMJhzJON2FwK9gk/RbOSHHh0XqpZX3snVnJD53SonRzwRg9Wzycec59+518iGWyl5YONkO7nYNGIWOPzr1XEt+9eSTzxS2B+pHxHNKZwrSuvC0JaCMNFrL4Z3ecivHUz3qLe6M5U0q++DhmLDzRVZW6yvu5DoO7bGGiVdQ3dgu+8rwLJutXrvEBh458X7gdU4vEznR1OHqsjtGsn4eozZNx2C6EduzGraohu3oRIySPWGCS2ezeNm9aDobqF071LhkMPAY8DUgUeA0YDp4BAO0UdSz/WLjfb3zuctgl/2lsZD9w3W1FNYvVBVMsksnMPsa8ridccQaLj6NkP4hESkSCBTz9G69qFxMljlnvMuGsSwdZpMhw+KIAsvWzweiWrW5H55XYh7EYkWX3kD8DTwBAEY5HYAEU4XNcoPbuX2rw+hYiJleFHCwbRsnMQho5usxMs30dSJsi+dSr24hIie/fRuGo50eMHcI8aiatvIWc2fCbtg4dagddfOXluF8zR+/SYlwgEM2RrqxBSIhFgmgmgBYgDYbV7dp6jd5GebD5Doi2C4bCjuByYtbXEm5qka/QE4U7vgppbSNvWDUSPHSFWXYXV1oRt4CD0rhnEqmtiicNVhkwknjuvDYXHPdsz7vp/GD6XJjw+Ghc/E3XPmGbzXjFcyHic5hXvoXt9OIuLEV3S0SyBZSnYLi/DmeFHsSRNH39KZNtOUm+ZgmhpJlbXhOF3EFi3nsiebWZ0/74qrORIoOnbBlFX3823740cP5Yuo1GkKkCC+dUetCFX4Ci5DGdhHyQ6AoktLx9pmkQPVtLyxkvIaByp6rgGDSO4ZhneSZMxm+sJf7TqNJDfzqZ1sUloA54Q7pT7RUYWVk0VjmsnkGwOSKs5EEW3O/ScXMzmppjucKiJYKuGrmMvHoRZVUni1FF8d9xFtHI/oWUvvwIsB5qAbf/3LhAe7xytR6+FisdrS5ysQ8nKQsvJtRInjmO11CuyqQG1oC+avwtGbjHey4fT+MkyIsteOgkMBmp/6DLqwFQlt+BPRsnAPMVwK5rLjXB50fJ7oTQEiLtd0txXTuSjd1fIcPDZ9tEr+ZGR3Z4u8X2U/wN9xvlbjkRikwAAAABJRU5ErkJggg==\" style=\"width: 28px; height: 28px;\">Poisson rare quotidien",
        tip: achievementsdailytips[900023]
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
