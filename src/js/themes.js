  var now = new Date(),
  /* Theme Halloween*/
      starth = new Date("2019-10-15 18:00:00"),
      endh = new Date("2019-11-05 17:59:59");
  /* Theme Hivernel */
      startn = new Date("2018-12-11 18:00:00"),
      endn = new Date("2019-01-08 17:59:59");
    /* Calendrier Hivernel */
      startc = new Date("2019-12-01 00:05:00"),
      endc = new Date("2019-12-26 23:59:59");
      startf = new Date("2018-12-01 00:05:00"),
      endf = new Date("2019-01-03 17:59:59");
  /* Poisson avril*/
<<<<<<< HEAD
      starta = new Date("2019-04-01 00:00:01"),
      enda = new Date("2019-04-01 23:59:59");
      starts = new Date("2019-04-01 00:00:01"),
      ends = new Date("2019-04-18 21:00:00");
=======
      starta = new Date("2021-04-01 00:00:01"),
      enda = new Date("2021-04-01 23:59:59");
      starts = new Date("2020-04-14 18:00:00"),
      ends = new Date("2020-05-12 17:59:59");
>>>>>>> 9c5406bb367b0a576ccd954712d18a95f68cc45d
      /* Paques */
      startp = new Date("2019-04-21 00:00:01"),
      endp = new Date("2019-04-21 23:59:59");
  /* PoF */
<<<<<<< HEAD
      startpof = new Date("2019-04-18 21:00:01"),
      endpof = new Date("2020-12-31 23:59:59");
=======
      startpof = new Date("2020-04-02 00:00:01"),
      endpof = new Date("2020-04-14 17:59:59");
>>>>>>> 9c5406bb367b0a576ccd954712d18a95f68cc45d

    if(now >= startpof && now <= endpof) {
      /* document.write('<link rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-pof.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-4.png" id="footer-pof" />');
      }); */
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-givre.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-givre2-tiny.png" id="footer-pof" />');
          $('img.brand-logo').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/logobleu.png" alt="androuw" class="brand-logo">');
      });
    }

    if(now >= starth && now <= endh) {
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-halloween.min.css" />');
      $( function() {
          $('img.brand-logo').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/logohalloweenlbmv2.png" alt="androuw" class="brand-logo">');
          $('#footer-pof').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/footer1halloweenv5.png" id="footer-pof">');
      });
    }

    if(now >= startn && now <= endn) {
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-hivernel.min.css" />');
      /* Footer PoFnoel
      $( function() {
          $('#footer').prepend('<img src="https://waldolf.fr/Bottom_Graphics_3_noelok2.png" id="footer-pof" />');
      });*/
    }
/*
    if(now >= startc && now <= endc)  {
      var year = now.getFullYear();
      document.write('<script type="text/javascript" src="https://data.gw2.fr/winter-event-'+year+'/assets/calendar.js"></script>');
    }

    if(now >= startm && now <= endm) {
      document.write('<style>#header {background-image: url("https://www.lebusmagique.fr/medias/images/bannierenoel2018.jpg");}</style>');
    }
*/
    if(now >= starts && now <= ends) {
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-sab.min.css" />');
      /* Footer SAB
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/super-adventure-box-carte3-tiny.png" id="footer-sab" />');
      });*/
    }
    if(now >= starta && now <= enda) {
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-1avril.min.css" />');
    }
    if(now >= startp && now <= endp) {
      document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.com/lebusmagique.theme-paques.min.css" />');
    }
