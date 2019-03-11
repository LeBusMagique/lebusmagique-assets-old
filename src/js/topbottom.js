$(document).ready(function(){

  $('body')
    .append('<a href="#top" class="top_link" title="Revenir en haut de page"></a>')
    .append('<a href="#bas" class="bas_link" title="Aller en bas de page"></a>');

  $(window).scroll(function(){
    var posScroll = $(document).scrollTop(),
    speed = 300,
    un = 150,
    top = 550;

    if (posScroll >= un) {
            $('.brand-logo').fadeIn(speed).css("height","56px");
    } else {
            $('.brand-logo').fadeOut(speed).css("height","100px");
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
