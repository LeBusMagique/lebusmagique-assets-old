jQuery(document).ready(function($) {
  var $twitchnext = $('body').find('[data-twitch-next]');

  if($twitchnext.length > 0) {

    $('[data-twitch-next]').each(function() {

      var target = $(this);

      target.html('');

      $.get('https://v2.lebusmagique.fr/fr/events/next-stream').done(function(res) {
        if(res.length >= 100) {
          target.html(res);

          var next = $('.next-twitch-countdown').data('countdown');

          $('.next-twitch-countdown').countdown(next, function(event) {
          var totalDays = event.offset.weeks * 7 + event.offset.days;
          var $this = $(this).html(event.strftime(''
              + ((totalDays) ? '<div><span class="num">'+totalDays+'</span><span class="label">jours</span></div>' : '')
              + ((totalDays || event.offset.hours) ? '<div><span class="num">%H</span><span class="label">heures</span></div>' : '')
              + ((totalDays || event.offset.hours || event.offset.minutes) ? '<div><span class="num">%M</span><span class="label">minutes</span></div>' : '')
              + ((totalDays || event.offset.hours || event.offset.minutes || event.offset.secondes) ? '<div><span class="num">%S</span><span class="label">secondes</span></div>' : '') ));
          });

        }
      });

    });
  }
});
