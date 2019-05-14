

function _init_twitch_next() {

  var $twitchnext = $('body').find('[data-twitch-next]');

  if($twitchnext.length > 0) {

    $('[data-twitch-next]').each(function() {

      var target = $(this);

      target.html('');

      $.get('https://outils.lebusmagique.fr/twitch/next.php').done(function(res) {
        if(res.length >= 100) {
          target.html(res);
        }
      });

    });
  }

}


$(document).ready(function() {

  _init_twitch_next();

});
