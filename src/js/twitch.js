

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

          $('.next-twitch-countdown').countdown('2019-11-27', function(event) {
          var totalDays = event.offset.weeks * 7 + event.offset.days;
          var $this = $(this).html(event.strftime(''
              + '<div><span class="num">'+totalDays+'</span><span class="label">jours</span></div>'
              + '<div><span class="num">%H</span><span class="label">heures</span></div>'
              + '<div><span class="num">%M</span><span class="label">minutes</span></div>'
              + '<div><span class="num">%S</span><span class="label">secondes</span></div>'));
          });

          // var currentDate = new Date();
  				// var futureDate  = new Date(next);
          // var diff = futureDate.getTime() / 1000 - currentDate.getTime() / 1000;

          // var clock = $('.next-twitch-countdown').FlipClock(diff, {
  					// clockFace: 'DailyCounter',
  					// countdown: true
  				// });
        }
      });

    });
  }

}


$(document).ready(function() {

  _init_twitch_next();

});
