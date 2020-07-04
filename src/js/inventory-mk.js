var GW2_API = 'https://api.guildwars2.com/v2';

$(document).ready(function() {
  _init_inventory_mk();
});

function _init_inventory_mk() {

  var $inventory = $(document).find('div[data-inventory-mk]');

  if($inventory.length > 0) {

    init_inventory_mk_form($inventory);
    inventory_mk_api_key();
    inventory_mk();

    tippy(document.body, {
      target: '[data-tippy-content]',
      interactive: true
    });

  }

}

function init_inventory_mk_form(target) {

  target.append(
    '<section class="nes-container with-title"><div id="inventory-mk-form">' +
      '<h4>Faites le ménage dans votre inventaire</h4>' +
      '<div class="inner">' +
        '<p><em>Le rangement doit consister essentiellement à restaurer l\'équilibre entre les êtres humains, leurs biens et la maison dans laquelle ils vivent.</em><br />&mdash;&nbsp;Marie Kondo</p>' +
        '<p><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "characters" et "progression") et collez-la dans le champ ci-dessous pour vous aider à faire du rangement. Les données sont mises à jour toutes les 10 minutes.</p>' +
        '<input type="text" id="inventory_mk_api_key" placeholder="Copiez votre clé puis validez" class="nes-input" autocomplete="off">' +
        '<button id="inventory_mk_send" class="nes-btn is-success">Valider</button>' +
        '<button id="inventory_mk_reset" class="nes-btn is-error pull-right">Réinitialiser</button>' +
      '</div>' +
    '</div></section>' +
    '<div id="inventory-mk-result"><div class="wait"></div><ul></ul><div class="details"></div></div>'
  );
}

function inventory_mk_api_key() {
  var inventory_mk_api_key = localStorage.getItem("inventory_mk_api_key");
  if (inventory_mk_api_key) {
      $('#inventory_mk_api_key').val(inventory_mk_api_key);
  }

  $(document).on('click', '#inventory_mk_send', function() {
    localStorage.setItem("inventory_mk_api_key", $('#inventory_mk_api_key').val());
    inventory_mk();
  });

  $('#inventory_mk_reset').on('click', function() {
    localStorage.removeItem("inventory_mk_api_key");
    $('#inventory_mk_api_key').val('').focus();
    inventory_mk();
  });

}

function inventory_mk() {

  var inventory_mk_api_key = $('#inventory_mk_api_key').val();
  var target = $(document).find('div[data-inventory-mk] #inventory-mk-result');
  var reload_data;

  if(inventory_mk_api_key.length == 0) {
    clearTimeout(reload_data);
    return;
  }

  if(target.length <= 0) {
    return;
  }

  target.find('.wait').html('<p class="tac"><i class="fas fa-sync fa-spin"></i> Initialisation...</p>');

  $.getJSON(LBM_TOOLS_API + '/inventory-mk.php', { 'token': inventory_mk_api_key }, function (res) {
    target.find('.wait').append('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement des données.</p>');
    $(res).each(function(k, v) {
      target.find('> ul').append('<li class="rarity-'+v.rarity+'" data-index="'+k+'"><img src="'+v.icon+'" title="'+v.name+'" /><span class="total">'+v._total+' ('+v._sources.length+')</span></li>');
    });

    $('div[data-inventory-mk] #inventory-mk-result ul li').on('click', function(e) {
      var index = $(this).data('index');
      var item = res[index];

      var list = new Array();

      $(item._sources).each(function(k, v) {
        if(v.source == 'bank') {
          list.push('<li><span>Banque</span><span>&times;&nbsp;'+v.count+'</span></li>')
        } else {
          list.push('<li><span>'+v.source+'</span><span>&times;&nbsp;'+v.count+'</span></li>')
        }
      });

      list.push('<li><span>TOTAL</span><span>&times;&nbsp;'+item._total+'</span></li>');

      var html = " \
        <h2>"+item.name+"</h2> \
        <ul>"+ list.join('') +"</ul> \
      ";

      $('div[data-inventory-mk] #inventory-mk-result .details').html(html);

    });

    // console.log(res);
  });

  // $.get(GW2_API + '/account/bank', { 'access_token': inventory_mk_api_key }, function (res) {
  //   target.append('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement de la banque.</p>');
  //
  //   $(res).each(function(k, v) {
  //
  //     if(items.indexOf(v.id) < 0) {
  //       items.push(v.id);
  //     }
  //
  //     if(!data[v.id]) {
  //       data[v.id] = {
  //         sources: [
  //           {
  //             source: 'bank',
  //             count: v.count
  //           }
  //         ],
  //         total: v.count
  //       };
  //     } else {
  //       data[v.id].sources.push({
  //         source: 'bank',
  //         count: v.count
  //       });
  //
  //       data[v.id].total = data[v.id].total + v.count;
  //     }
  //
  //   });
  //
  //
  // });
  //
  // $.get(GW2_API + '/characters', { 'access_token': inventory_mk_api_key }, function (res) {
  //   target.append('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement des personnages.</p>');
  //
  //   var max = res.length;
  //   var i = 1;
  //
  //   $(res).each(function(k, v) {
  //     $.get(GW2_API + '/characters/' + v + '/inventory', { 'access_token': inventory_mk_api_key }, function (res) {
  //       target.append('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement de l\'inventaire de '+ v +' ('+i+'/'+max+').</p>');
  //       i++;
  //     });
  //   });
  // });
  //
  // $.get(GW2_API + '/items', { 'access_token': inventory_mk_api_key, 'ids': items.join(',') }, function (res) {
  //   target.append('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement des objets.</p>');
  //
  //   $(res).each(function(k, v) {
  //     data[v.id].name = v.name;
  //   });
  // });

  // console.log(data);

  reload_data = setTimeout(function() {
      inventory_mk();
  }, 600000);

}
