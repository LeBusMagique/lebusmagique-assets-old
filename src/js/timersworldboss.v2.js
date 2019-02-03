/**
 * Penser à mettre les heures de spawns en UTC !!!
 */

var timers_worldboss_data = [
  {
    id: 'Gol',
    name: 'Golem Marque II',
    waypoint: '[&amp;BNQCAAA=]',
    spawns: [
      '23:00', '02:00', '05:00', '08:00', '11:00', '14:00', '17:00', '20:00'
    ],
    rewards: {
      items: '1',
      dragonite: '15-25',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Gui',
    name: 'Guivre de la jungle',
    waypoint: '[&amp;BEEFAAA=]',
    spawns: [
      '23:15', '01:15', '03:15', '05:15', '07:15', '09:15', '11:15', '13:15',
      '15:15', '17:15', '19:15', '21:15'
    ],
    rewards: {
      items: '1',
      dragonite: '3-5'
    },
    link: ''
  },
  {
    id: 'Jor',
    name: 'Griffe de Jormag',
    waypoint: '[&amp;BHoCAAA=]',
    spawns: [
      '23:30', '02:30', '05:30', '08:30', '11:30', '14:30', '17:30', '20:30'
    ],
    rewards: {
      items: '1',
      dragonite: '15-25',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Beh',
    name: 'Béhémoth des ombres',
    waypoint: '[&amp;BPwAAAA=]',
    spawns: [
      '23:45', '01:45', '03:45', '05:45', '07:45', '09:45', '11:45', '13:45',
      '15:45', '17:45', '19:45', '21:45'
    ],
    rewards: {
      items: '1',
      dragonite: '3-5',
    },
    link: ''
  },
  {
    id: 'Teq',
    name: 'Tequatl le Sans-soleil',
    waypoint: '[&amp;BNABAAA=]',
    spawns: [ '23:55', '02:55', '06:55', '11:25', '18:55' ],
    rewards: {
      items: '2',
      dragonite: '20',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Teq',
    name: 'Tequatl l\'auto-bronzant',
    waypoint: '[&amp;BNABAAA=]',
    spawns: [ '15:55' ],
    rewards: {
      items: '2',
      dragonite: '20',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Tai',
    name: 'Taidha Covington',
    waypoint: '[&amp;BKgBAAA=]',
    spawns: [ '00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '22:00' ],
    rewards: {
      items: '1',
      dragonite: '3-5',
    },
    link: ''
  },
  {
    id: 'Cha',
    name: 'Chamane de Svanir',
    waypoint: '[&amp;BH4BAAA=]',
    spawns: [
      '00:15', '02:15', '04:15', '06:15', '08:15', '10:15', '12:15', '14:15',
      '16:15', '18:15', '20:15', '22:15'
    ],
    rewards: {
      items: '1',
      dragonite: '3-5'
    },
    link: ''
  },
  {
    id: 'Meg',
    name: 'Mégadestructeur',
    waypoint: '[&amp;BM0CAAA=]',
    spawns: [
      '00:30', '03:30', '06:30', '09:30', '12:30', '15:30', '18:30', '21:30'
    ],
    rewards: {
      items: '1'
    },
    link: ''
  },
  {
    id: 'Ele',
    name: 'Élémentaire de feu',
    waypoint: '[&amp;BEYAAAA=]',
    spawns: [
      '00:45', '02:45', '04:45', '06:45', '08:45', '10:45', '12:45', '14:45',
      '16:45', '18:45', '20:45', '22:45'
    ],
    rewards: {
      items: '1',
      dragonite: '3-5',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Gra',
    name: 'Triple terreur',
    waypoint: '[&amp;BKoBAAA=]',
    spawns: [
      '00:55', '03:55', '07:55', '12:25', '16:55', '19:55'
    ],
    rewards: {
      items: '2',
      dragonite: '40',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Des',
    name: 'Le Destructeur',
    waypoint: '[&amp;BE4DAAA=]',
    spawns: [
      '01:00', '04:00', '07:00', '10:00', '13:00', '16:00', '19:00', '22:00'
    ],
    rewards: {
      items: '1',
      dragonite: '12-25',
    },
    link: ''
  },
  {
    id: 'Ulg',
    name: 'Ulgoth le Modniir',
    waypoint: '[&amp;BLEAAAA=]',
    spawns: [
      '01:30', '04:30', '07:30', '10:30', '13:30', '16:30', '19:30', '22:30'
    ],
    rewards: {
      items: '1',
      dragonite: '3-5',
      chests: '2'
    },
    link: ''
  },
  {
    id: 'Kar',
    name: 'Reine karka',
    waypoint: '[&amp;BNcGAAA=]',
    spawns: [
      '01:55', '05:55', '10:25', '14:55', '17:55', '22:55'
    ],
    rewards: {
      items: '2',
      dragonite: '30',
      chests: '2'
    },
    link: ''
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

var startHour = new Date();
startHourUTC = startHour.getUTCHours();
startMinUTC = startHour.getUTCMinutes();

console.log('hourUTC', startHourUTC + ':' + startMinUTC);
console.log('hourLocal', startHour.getHours() + ':' + startHour.getMinutes());


function _init_timers_worldboss() {

  var $timersworldboss = $('#content-area').find('[data-timers-wb]');

  if($timersworldboss.length > 0) {

    $('#content-area [data-timers-wb]').each(function() {

      var timersworldboss = $(this),
          inner = timersworldboss.html(),
          data = new Array();

        timersworldboss.html('Chargement en cours...');

        $.each(timers_worldboss_data, function(k, wb) {

          $.each(wb.spawns, function(i, b) {

            var uid = b.replace(":", "");

            ndata = {
              id: wb.id + uid,
              name: wb.name,
              waypoint: wb.waypoint,
              start: uid,
              spawn: b,
              rewards: {
                items: wb.rewards.items,
                dragonite: wb.rewards.dragonite,
                chests: wb.rewards.chests
              },
              link: wb.link
            };

            data.push(ndata);

          });

        });

        dataSort = data.sort(function(a, b) {
            var x = a.start;
            var y = b.start;
            return x < y ? -1 : x > y ? 1 : 0;
        });

        var table = '<table id="wbTable"><thead><tr><th>&nbsp;</th><th>Point de passage</th><th>Horaire (Europe Centrale)</th><th colspan="3">Récompenses</th><th>Fait</th></tr></thead><tbody>';

        $.each(dataSort, function(k, wb) {

          var i = k + 1,
              items = (wb.rewards.items) ? '<td class="tar">' + wb.rewards.items + ' <img src="/medias/images/35px-tarnished-chain-armor.png?fx=r_16_16" width="16" height="16" alt="Objet Gold" /></td>' : '<td class="tac">&times;</td>',
              dragonite = (wb.rewards.dragonite) ? '<td class="tar">' + wb.rewards.dragonite + ' <img src="/medias/images/dragonite-ore.png?fx=r_16_16" width="16" height="16" alt="Minerai de dragonite" /></td>' : '<td class="tac">&times;</td>',
              chests = (wb.rewards.chests) ? '<td class="tar">' + wb.rewards.chests + ' <img src="/medias/images/gilded-coffer.png?fx=r_16_16" width="16" height="16" alt="Coffre de champion" /></td>' : '<td class="tac">&times;</td>';


          table +=  '<tr id="' + wb.start + '"><th>' + wb.name + '</th>'+
                    ' <td><copy-button id="copy-button" target-text="' + wb.waypoint + '">' + wb.waypoint + '</copy-button></td>'+
                    ' <td id="cd' + i + '">' + wb.spawn + '</td>'+
                    items +
                    dragonite +
                    chests +
                    ' <td><a href="#!" class="checkbox" id="check' + wb.id +'"></a></td>'+
                    '</tr>';
        });

        table += '</tbody></table>';

        timersworldboss.html(table);

    });
  }

}


$(document).ready(function() {

  _init_timers_worldboss();

});