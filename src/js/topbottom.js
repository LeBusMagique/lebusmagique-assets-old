$(document).ready(function(){
      var mediataille = $(document).clientWidth(),

  $('body')
    .append('<a href="#top" class="top_link" title="Revenir en haut de page"></a>')
    .append('<a href="#bas" class="bas_link" title="Aller en bas de page"></a>');

  $(window).scroll(function(){
    var posScroll = $(document).scrollTop(),
    speed = 300,
    un = 250,
    deux = 1200
    top = 550;

    if (posScroll >= un & mediataille >= deux) {
            $('.brand-logo').css("height","56px");
    } else {
      $('.brand-logo').css("height","100px");
    }

    if(posScroll >= top) {
      $('.top_link').fadeIn(speed);
      $('.bas_link').fadeIn(speed);
    } else {
      $('.top_link').fadeOut(speed);
      $('.bas_link').fadeOut(speed);
    }
  });

});
