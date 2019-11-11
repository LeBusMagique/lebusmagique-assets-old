

function _init_twitch_next() {

  var $twitchnext = $('body').find('[data-twitch-next]');

  if($twitchnext.length > 0) {

    $('[data-twitch-next]').each(function() {

      var target = $(this);

      target.html('');

      $.get('https://outils.lebusmagique.fr/twitch/prochain.php').done(function(res) {
        if(res.length >= 100) {
          target.html(res);

          var next = $('.next-twitch-countdown').data('countdown');
          var currentDate = new Date();
  				var futureDate  = new Date(next);
          var diff = futureDate.getTime() / 1000 - currentDate.getTime() / 1000;

          var clock = $('.next-twitch-countdown').FlipClock(diff, {
  					clockFace: 'DailyCounter',
  					countdown: true
  				});
        }
      });

    });
  }

}


$(document).ready(function() {

  _init_twitch_next();

});
