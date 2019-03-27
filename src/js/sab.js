
function sab_api_key() {
  var sab_api_key = localStorage.getItem("sab_api_key");
  if (sab_api_key) {
      $('#sab_api_key').val(sab_api_key);
  }

  $(document).on('click', '#sab_send', function() {
    localStorage.setItem("sab_api_key", $('#sab_api_key').val());
    sab();
  });

  $('#sab_reset').on('click', function() {
    localStorage.removeItem("sab_api_key");
    $('#sab_api_key').val('').focus();
    sab();
  });

}

function sab() {

  var sab_api_key = $('#sab_api_key').val();
  var target = $(document).find('div[data-super-adventure-box] #sab-result');
  var reload_data;

  if(sab_api_key.length == 0) {
    clearTimeout(reload_data);
    return;
  }

  if(target.length <= 0) {
    return;
  }

  target.html('<p class="tac"><i class="fas fa-sync fa-spin"></i> Chargement en cours</p>');

  $.get('https://outils.lebusmagique.fr/api/sab.php', { 'token': sab_api_key }, function (res) {
    target.html(res);
  });

  reload_data = setTimeout(function() {
      sab();
  }, 600000);

}

function init_sab_form(target) {

  target.append(
    '<section class="nes-container with-title"><div id="sab-form">' +
      '<h4>Suivez votre progression dans la SAB</h4>' +
      '<div class="inner">' +
        '<p><a href="https://account.arena.net/applications/create" target="_blank">Créez une clé</a> (cochez "characters" et "progression") et collez-la dans le champ ci-dessous pour connaître votre avancement dans la <strong>Super Adventure Box</strong>. Les données sont mises à jour toutes les 10 minutes.</p>' +
        '<input type="text" id="sab_api_key" placeholder="Copiez votre clé puis validez" class="nes-input" autocomplete="off">' +
        '<button id="sab_send" class="nes-btn is-success">Valider</button>' +
        '<button id="sab_reset" class="nes-btn is-error pull-right">Réinitialiser</button>' +
      '</div>' +
    '</div></section>' +
    '<div id="sab-result"></div>'
  );
}


function _init_sab() {

  var $sab = $(document).find('div[data-super-adventure-box]');

  if($sab.length > 0) {

    init_sab_form($sab);
    sab_api_key();
    sab();

    tippy(document.body, {
      target: '[data-tippy-content]',
      interactive: true
    });

  }


}


$(document).ready(function() {
  _init_sab();
});
