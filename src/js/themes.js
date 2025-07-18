  var now = new Date(),
  /* Theme Halloween*/
      starth = new Date("2023-10-17 18:00:00"),
      endh = new Date("2023-11-07 17:59:59");
  /* Theme Hivernel */
      startn = new Date("2022-12-13 18:00:00"),
      endn = new Date("2023-01-10 20:59:59");
    /* Calendrier Hivernel */
      startc = new Date("2020-12-01 00:01:00"),
      endc = new Date("2020-12-26 23:59:59");
      startf = new Date("2018-12-01 00:05:00"),
      endf = new Date("2019-01-03 17:59:59");
  /* Poisson avril*/
      starta = new Date("2021-04-01 00:00:01"),
      enda = new Date("2021-04-01 23:59:59");
      startsab = new Date("2024-04-01 18:00:00"),
      endsab = new Date("2024-05-07 20:59:59");
      /* Paques */
      startp = new Date("2019-04-21 00:00:01"),
      endp = new Date("2019-04-21 23:59:59");
      /* PoF */
      startpof = new Date("2019-04-02 00:00:01"),
      endpof = new Date("2019-04-14 17:59:59");
      /* Givre */
      startgivre = new Date("2021-10-09 21:00:00"),
      endgivre = new Date("2022-02-28 17:59:59");
      /* EoD */
      starteod = new Date("2023-04-17 21:00:00"),
      endeod = new Date("2023-10-17 17:59:59");
      /* SotO */
      startsoto = new Date("2024-05-07 21:00:00"),
      endsoto = new Date("2024-06-19 15:59:59");
      /* JW */
      startjw = new Date("2024-06-19 16:00:00"),
      endjw = new Date("2030-04-01 17:59:59");

    if(now >= startpof && now <= endpof) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-pof.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-4.png" id="footer-pof" class="footer-pof" />');
      });
    }

    if(now >= startgivre && now <= endgivre) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-givre.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-givre2-tiny.png" id="footer-pof" class="footer-pof" />');
          $('img.brand-logo').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/logobleu.png" alt="androuw" class="brand-logo">');
      });
    }

    if(now >= starteod && now <= endeod) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-eod.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/eod-footer-v4.4.png" id="footer-pof" class="footer-pof footer-eod" />');
          $('img.brand-logo').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/logo.png" alt="logo" class="brand-logo">');
      });
    }

    if(now >= startsoto && now <= endsoto) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-soto.min.css" />');
      $( function() {
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/testbannieresoto4.png" id="footer-pof" class="footer-pof footer-eod footer-soto" />');
      });
    }

    if(now >= startjw && now <= endjw) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-jw.min.css" />');
      //$( function() {
      //    $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/testfooterjw2-8comp2.png" id="footer-pof" class="footer-pof footer-eod footer-soto" />');
      //});
    }

    if(now >= starth && now <= endh) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-halloween.min.css" />');
      $( function() {
          $('img.brand-logo').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/logohalloweenlbmv2.png" alt="androuw" class="brand-logo">');
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/footer1halloweenv5.png" id="footer-pof" class="footer-pof" >');
      });
    }

    if(now >= startn && now <= endn) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-hivernel.min.css" />');
      /* Footer PoFnoel */
      $( function() {
        $('#footer-pof').replaceWith('<img src="https://waldolf.fr/Bottom_Graphics_3_noelok2.png" id="footer-pof" class="footer-pof" />');
          /* $('#footer').prepend('<img src="https://waldolf.fr/Bottom_Graphics_3_noelok2.png" id="footer-pof" />'); */
      });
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
    if(now >= startsab && now <= endsab) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-sab.min.css" />');
      /* Footer SAB */
      $( function() {
          /* $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-givre2-tiny.png" id="footer-pof" />'); */
          $('#footer').prepend('<img src="https://www.lebusmagique.fr/medias/images/super-adventure-box-carte3-tiny.png" id="footer-pof" class="footer-sab" />');
      });
    }
    if(now >= starta && now <= enda) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-1avril.min.css" />');
      $( function() {
          $('#footer-pof').replaceWith('<img src="https://www.lebusmagique.fr/medias/images/bottom-graphics-4.png" id="footer-pof" class="footer-pof" />');
      });
      // document.write('<style>body img{transform: rotate(180deg);}footer img{transform: rotate(0deg);}</style>');
    }
    if(now >= startp && now <= endp) {
      // document.write('<link id="cssg" rel="stylesheet" type="text/css" href="https://lebusmagique.netlify.app/lebusmagique.theme-paques.min.css" />');
    }
