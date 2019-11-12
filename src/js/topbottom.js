$(document).ready(function(){

  $('body')
    .append('<a href="#top" class="top_link" title="Revenir en haut de page"></a>')
    .append('<a href="#bas" class="bas_link" title="Aller en bas de page"></a>');

  $(window).scroll(function(){
    var posScroll = $(document).scrollTop(),
    speed = 300,
    un = 250,
    top = 550;

if(window.innerWidth>1315) {
    if (posScroll >= un) {
            $('.brand-logo').css("height","56px");
            $('.brand-logo').css("margin-top","0px");
          } else {
      $('.brand-logo').css("height","100px");
      $('.brand-logo').css("margin-top","0px");
    }
  }
if(window.innerWidth<1199) {
    if (posScroll >= un) {
    $('.brand-logo').css("height","40px");
    $('.brand-logo').css("margin-top","25px");
    $('.brand-logo').css("margin-left","-55px");
    $('.brand-titles').css("margin-left","-15px");
     $('div#header-main').css("height","0em");
   } else {
   $('.brand-logo').css("height","90px");
   $('.brand-logo').css("margin-top","40px");
   $('.brand-logo').css("margin-left","10px");
   $('div#header-main').css("height","3.5em");
 }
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
