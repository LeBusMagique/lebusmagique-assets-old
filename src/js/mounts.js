function get_mounts() {
  var $mounts_api_key = $('[data-mounts] input#mounts_api_key');
  if( $mounts_api_key.val().length > 0 ) {
    $.getJSON( 'https://api.guildwars2.com/v2/account/mounts/skins?access_token=' + $mounts_api_key.val(), function(data){

      $('[data-mounts] span#mounts_i_have').text(data.length);

      $.each(data, function(i, mount){
        $('[data-mounts] tr[data-mount="'+mount+'"]').hide();

        if( localStorage.getItem("mounts_api_key") !== $mounts_api_key.val() ) {
          localStorage.setItem("mounts_api_key", $mounts_api_key.val());
        }

      });
    }).fail(function(e) {
      var mounts_error_msg = e.responseJSON.text;
      switch(mounts_error_msg) {
        case 'Invalid access token':
          alert('Clé API invalide');
          $mounts_api_key.val('').focus();
          break;

        case 'requires scope progression':
          alert('Vous devez utiliser une clé avec un accès à "progression".');
          $mounts_api_key.val('').focus();
          break;
      }
    });
  } else {
    alert('Merci de renseigner une clé API.');
    $mounts_api_key.focus();
  }
}

function chunkArray(myArray, chunk_size){
    var results = [];

    while (myArray.length) {
        results.push(myArray.splice(0, chunk_size));
    }

    return results;
}

Object.size = function(obj) {
    var size = 0, key;
    for (key in obj) {
        if (obj.hasOwnProperty(key)) size++;
    }
    return size;
};

function _init_mounts() {

  var $mounts = $('#content').find('div[data-mounts]');
  var error;

  var size = Object.size(_mounts);

  var $form = '<p><label for="mounts_api_key"><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "progression") et collez-la dans le champ ci-dessous pour connaître les apparences de monture qu\'il vous manque.</label><input type="text" id="mounts_api_key" placeholder="Copiez votre clé puis validez" class="input-block-level" /><button id="mounts_send" class="btn btn-primary">Quelles apparences me manquent-ils ?</button><button id="mounts_reset" class="btn btn-error pull-right">Réinitialiser</button></p><p><strong>Vous avez <span id="mounts_i_have">0</span>/<span id="mounts_max">'+size+'</span> apparences de montures parmis celles disponibles dans l\'API.</strong></p>';
  var $table = '<table class="table" width="100%" id="mounts"><thead><tr class="thead"><th>Icon</th><th>Nom</th><th>Monture</th><th>Famille</th><th>Licence</th><th>Prix</th><th>Aperçu</th></tr></thead><tbody></tbody></table>';

  if($mounts.length > 0) {

    $mounts.html($form+$table);

    $('#content [data-mounts]').each(function() {

      var _mounts_ids;
      var tr = [];

      $.getJSON('https://api.guildwars2.com/v2/mounts/skins', function(res) {
        if(res) {

          var _max = res.length;

          var _ids = chunkArray(res, 146);

          $.each(_ids, function(k, ids) {

            var ids = ids.join(',');

            $.get('https://api.guildwars2.com/v2/mounts/skins', {'ids': ids}).done(function(res) {

              $.each(res, function(k, v) {
                var id = v.id;
                var name = v.name;
                var icon = v.icon;
                var type = v.mount;
                if(type == 'raptor'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-raptor.png" width="36px" />'
                }
                if(type == 'springer'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-springer.png" width="36px" />'
                }
                if(type == 'skimmer'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-skimmer.png" width="36px" />'
                }
                if(type == 'jackal'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-jackal.png" width="36px" />'
                }
                if(type == 'griffon'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-griffon.png" width="36px" />'
                }
                if(type == 'roller_beetle'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/roller-beetle-map-icon-.png" width="36px" />'
                }
                if(type == 'skyscale'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/iconedracaille.png" width="36px" />'
                }
                if(type == 'warclaw'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/warclicone.png" width="36px" />'
                }

                if(typeof(_mounts[id]) !== 'undefined') {
                  var mount = _mounts[id],
                      famille = mount.famille,
                      licence = mount.licence,
                      pricegem = (typeof(mount.pricegem) !== 'undefined') ? '<p>'+mount.pricegem+'<img title="'+mount.pricegem+' gemmes" src="https://www.lebusmagique.fr/medias/images/gemme-32px.png" width="22px" /></p>' : '',
                      pricepo = (typeof(mount.pricecc) !== 'undefined') ? '<p>'+mount.pricepo+'<img title="'+mount.pricepo+' po" src="https://www.lebusmagique.fr/medias/images/piecedor.png" width="22px" /> & '+mount.pricecc+'<img title="'+mount.pricecc+' contrats commerciaux" src="https://www.lebusmagique.fr/medias/images/trade-contract.png" width="22px" /></p>' : '<p>'+mount.pricepo+'<img title="'+mount.pricepo+' po" src="https://www.lebusmagique.fr/medias/images/piecedor.png" width="22px" /></p>',
                      price = (typeof(mount.pricegem) !== 'undefined') ? pricegem : pricepo,
                      img = '<a href="http://images.lebusmagique.fr/montures/apparences/'+id+'.jpg?fx=r_800_500" title="'+v.name+'" data-lity=""><i class="fas fa-map fa-2x" aria-hidden="true"></i></a>',
                      vid = (typeof(mount.apercuvid) !== 'undefined') ? '<a href="https://youtu.be/'+mount.apercuvid+'?autoplay=1" data-lity=""><i class="fab fa-youtube fa-2x" aria-hidden="true"></i></a>' : '';

                  tr.push('<tr data-mount="'+id+'"><td align="center"><img src="'+icon+'" width="50px" /></td><td>'+name+'</td><td align="center">'+type+'</td><td>'+famille+'</td><td>'+licence+'</td><td align="center">'+price+'</td><td><p align="center">'+img+' '+vid+'</p></td></tr>');
                } else {
                  tr.push('<tr data-mount="'+id+'"><td align="center"><img title="Aucune API disponible" src="https://www.lebusmagique.fr/medias/images/no-api-icon.png" width="50px" /></td><td colspan="6"> '+name+' (Apparence n°'+id+'), <em>informations manquantes</em></td></tr>');
                }
              });

              $mounts.find('table tbody').append(tr.join(''));

              var mounts_api_key = localStorage.getItem("mounts_api_key");

              if(mounts_api_key) {
                $('[data-mounts] input#mounts_api_key').val(mounts_api_key);
                get_mounts();
              }

            });


          });

        }
      }).fail(function(d) {

        var error = '<p style="color: red;">Impossible de récupérer les apparences via l\'API, merci de réessayer plus tard.<br />Si le problème persiste, n\'hésitez pas à nous le signaler dans les commentaires.</p>';

        $.each(_mounts, function(k, mount) {
          var name = mount.name,
              famille = mount.famille,
              licence = mount.licence,
              price = mount.price,
              img = (typeof(mount.apercuimg) !== 'undefined') ? '<a href="https://www.lebusmagique.fr/medias/images/'+mount.apercuimg+'.png?fx=r_800_500" title="'+mount.name+'" data-lity=""><i class="fas fa-map" aria-hidden="true"></i></a>' : '',
              vid = (typeof(mount.apercuvid) !== 'undefined') ? '<a href="https://youtu.be/'+mount.apercuvid+'?autoplay=1" data-lity=""><i class="fab fa-youtube" aria-hidden="true"></i></a>' : '';


            tr.push('<tr data-mount="'+k+'"><td align="center"><img title="Aucune API disponible2" src="https://www.lebusmagique.fr/medias/images/no-api-icon.png" width="50px" /></td><td>'+name+'</td><td align="center">&nbsp;</td><td>'+famille+'</td><td>'+licence+'</td><td>'+price+'</td><td><p align="center">'+img+''+vid+'</p></td></tr>');
        });

      });

      $.each(_mounts, function(k, v) {
        if(k >= 1000) {
            var mount = _mounts[k];
                famille = mount.famille;
                licence = mount.licence;
                type = mount.type;
                if(type == 'raptor'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-raptor.png" width="36px" />'
                }
                if(type == 'springer'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-springer.png" width="36px" />'
                }
                if(type == 'skimmer'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-skimmer.png" width="36px" />'
                }
                if(type == 'jackal'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-jackal.png" width="36px" />'
                }
                if(type == 'griffon'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/mount-griffon.png" width="36px" />'
                }
                if(type == 'roller_beetle'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/roller-beetle-map-icon-.png" width="36px" />'
                }
                if(type == 'skyscale'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/iconedracaille.png" width="36px" />'
                }
                if(type == 'warclaw'){
                  type = '<img title="'+type+'" src="https://www.lebusmagique.fr/medias/images/warclicone.png" width="36px" />'
                }
                pricegem = (typeof(mount.pricegem) !== 'undefined') ? '<p>'+mount.pricegem+'<img title="'+mount.pricegem+' gemmes" src="https://www.lebusmagique.fr/medias/images/gemme-32px.png" width="22px" /></p>' : '',
                pricepo = (typeof(mount.pricecc) !== 'undefined') ? '<p>'+mount.pricepo+'<img title="'+mount.pricepo+' po" src="https://www.lebusmagique.fr/medias/images/piecedor.png" width="22px" /> & '+mount.pricecc+'<img title="'+mount.pricecc+' contrats commerciaux" src="https://www.lebusmagique.fr/medias/images/trade-contract.png" width="22px" /></p>' : '<p>'+mount.pricepo+'<img title="'+mount.pricepo+' po" src="https://www.lebusmagique.fr/medias/images/piecedor.png" width="22px" /></p>',
                price = (typeof(mount.pricegem) !== 'undefined') ? pricegem : pricepo,
                img = '<a href="http://images.lebusmagique.fr/montures/apparences/'+k+'.jpg?fx=r_800_500" title="'+mount.name+'" data-lity=""><i class="fas fa-map fa-2x" aria-hidden="true"></i></a>',
                vid = (typeof(mount.apercuvid) !== 'undefined') ? '<a href="https://youtu.be/'+mount.apercuvid+'?autoplay=1" data-lity=""><i class="fab fa-youtube fa-2x" aria-hidden="true"></i></a>' : '';

            tr.push('<tr data-mount="'+k+'"><td align="center"><img title="Aucune API disponible" src="https://www.lebusmagique.fr/medias/images/no-api-icon.png" width="50px" /></td><td>'+mount.name+'</td><td align="center">'+type+'</td><td>'+famille+'</td><td>'+licence+'</td><td align="center">'+price+'</td><td><p align="center">'+img+' '+vid+'</p></td></tr>');
          }
      });

      $mounts.find('table tbody').append(tr.join(''));

    });

    $mounts.find('table').tablesorter();

  }

  $(document).on('click', '[data-mounts] button#mounts_send', function() {
    get_mounts();
  });

  $(document).on('click', '[data-mounts] button#mounts_reset', function() {
    localStorage.removeItem("mounts_api_key");
    $('[data-mounts] tr[data-mount]').show();
    $('#mounts_api_key').val('').focus();
    $('#mounts_i_have').text(0);
  });

}

$(document).ready(function() {
  _init_mounts();
});
