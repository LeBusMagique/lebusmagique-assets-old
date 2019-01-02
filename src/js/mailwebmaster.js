function mailwebmaster(utilisateur) {
    var domain  = "lebusmagique",           // indiquez ici le nom de votre domaine
        pays    = "fr",                     // fr, com, be, ch
        atsign  = String.fromCharCode(64),  // c'est le signe @
        point   = String.fromCharCode(46),  // c'est le "." point
        adr =  utilisateur + atsign + domain + point + pays;

    document.write("<" + "a" + " " + "href=" + "ma" +String.fromCharCode(105) + "lto" +String.fromCharCode(58) + adr +"?subject=LeBusMagique" + ">" + '<span style="color: #808080;">'+ utilisateur +'</span>' + "</a>");
  }