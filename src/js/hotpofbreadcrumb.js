var hot_pof_url_check = window.location.href;

var hot_urls = [
      'hotpofbreadcrumb.html', // Test case
      '/gw2-heart-of-thorns/',
			'/hotobus/',
    	'/raids/vallee-des-esprits',
    	'/raids/forteresse-des-fideles',
    	'/raids/passage-de-la-redemption',
    	'/raids/bastion-du-penitent',
    	'/succes/heart-of-thorns/',
    	'/succes/histoires-annexes/preservation-de-la-magie.html',
	    '/succes/histoires-annexes/justice-de-la-lame.html',
			'/succes/histoires-annexes/occurrences-d-anomalie.html',
			'/succes/histoires-annexes/chasseur-de-transferts.html',
			'/succes/histoires-annexes/chevalier-de-l-epine.html',
      '/succes/les-collections/collections-basiques/collection-basique-armure-a-lames-hot.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-d-agent.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-de-croise.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-d-erudit.html',
      '/succes/les-collections/collections-basiques/collection-basique-armes-auriques.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-de-porteur-de-lumiere.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-de-maitre-de-guerre.html',
      '/succes/les-collections/collections-basiques/collection-basique-sac-a-dos-de-magistrat.html',
      '/succes/les-collections/collections-basiques/collection-basique-armes-de-primordius.html',
      '/succes/les-collections/collections-basiques/collection-basique-armure-des-lignes-de-force.html',
      '/succes/les-collections/collections-rares/ochestre-mecanique-d-uzolan.html',
      '/succes/les-collections/collections-rares/collection-rare-reformateur-du-pacte.html',
      '/succes/les-collections/collections-rares/collection-rare-kohires-de-luminante.html',
      '/succes/les-collections/collections-rares/collection-rare-armes-automatisees.html',
    	'/succes/les-collections/collections-rares/collectionneur-de-relique.html',
      '/succes/les-collections/armes-legendaires/astralaria-i-la-machine.html',
    	'/succes/les-collections/armes-legendaires/astralaria-ii.html',
    	'/succes/les-collections/armes-legendaires/astralaria-iii-le-mechanisme.html',
    	'/succes/les-collections/armes-legendaires/astralaria-iv-le-cosmos.html',
    	'/succes/les-collections/armes-legendaires/espoir-i-recherche.html',
    	'/succes/les-collections/armes-legendaires/espoir-ii-developpement.html',
    	'/succes/les-collections/armes-legendaires/espoir-iii-prototype.html',
    	'/succes/les-collections/armes-legendaires/espoir-iv-le-catalyseur.html',
    	'/succes/les-collections/armes-legendaires/jamais-plus-i-branche-de-bois-corbeau.html',
    	'/succes/les-collections/armes-legendaires/jamais-plus-ii-baton-de-bois-corbeau.html',
    	'/succes/les-collections/armes-legendaires/jamais-plus-iii-le-baton-corbeau.html',
    	'/succes/les-collections/armes-legendaires/jamais-plus-iv-esprit-du-corbeau.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-i-la-chasse.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-i-journal-du-chasseur.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-ii-l-embuscade.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iii-tigris.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iii-journal-du-naturaliste.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iv-une-famille-originale.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iv-promenade-isolee.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iv-livre-infantile.html',
    	'/succes/les-collections/armes-legendaires/chuka-et-champawat-iv-guide-d-entrainement-du-tigre.html',
      '/succes/les-collections/collections-de-specialisation/armure-veillebrumes.html',
      '/succes/les-collections/collections-de-specialisation/armes-elevees-de-specialisations-elites.html',
      '/succes/les-collections/armure-legendaire/',
      '/hot-actes-1-a-4/',
      '/s3/',
    	'/aurora-eveil.html',
    	'/aurora-ii-renforcement.html',
    	'/aurora-eveil/',
      '/guides/equipement-hl/armure-legendaire.html',
    	'/guides/equipement-hl/colifichets-legendaires.html',
    	'/guides/equipement-hl/armes-legendaires/precurseurs-saison-3.html',
    	'/maitrises/liste-des-maitrises.html',
      '/hot.html',
      '/saison-3.html',
      '/m-o-x-pour-votre-instance.html',
      '/guides/guides-jce-avances/guide-jce-avance-le-chronomancien.html',
      '/guides/guides-jce-avances/support-en-raid-druide.html',
      '/le-cataclyste.html',
      '/maitre-du-nid.html',
      '/etudiant-prefere-de-zinn.html',
    	'/expedition-acquerir-son-hall-de-guilde.html',
      '/liste-des-points-de-maitrise/coeur-de-maguuma.html'
    ],
    pof_urls = [
      '/maitrises/liste-des-maitrises-1.html',
  	  '/pofobus/',
      '/maitrises/5-astuces-pour-mieux-profiter-des-montures.html',
  		'/maitrises/comparatif-des-5-montures.html',
  		'/gw2-pof/',
  		'/succes/les-collections/collections-basiques/cbpof',
  		'/succes/les-collections/collections-rares/crpof',
      '/apd-',
      '/apd-',
  		'/succes/les-collections/collections-de-specialisation/armes-elevees-de-specialisation-elite-pof.html',
      '/pof-actes-1-a-3/',
      '/s4/',
      '/s5/',
  		'/hspof',
      '/pof.html',
      '/saison-4.html',
      '/saison-5.html',
  		'/coalescence-i-illimitee.html',
  		'/capture-hall-guilde-refuge-de-chassevent.html',
  		'/chasses-a-la-prime/',
      '/raids/salle-des-chaines',
      '/raids/gambit-de-forgeconte',
      '/raids/la-cle-d-ahdashim',
      '/montures.html',
      '/razziafelis-en-monde-contre-monde.html',
      '/vision-i-eveil/',
      '/vision-i-eveil.html',
      '/vision-ii-prevoyance.html',
      '/souverrain-ne-des-cieux.html',
      '/le-tissesort.html',
      '/mission-d-attaque',
      '/maitrises-de-l-epopee-du-givre.html',
      '/missions-d-endiguement/',
      '/liste-des-points-de-maitrise/epopee-du-givre.html',
      '/liste-des-points-de-maitrise/desert-de-cristal.html',
      '/galerie-des-montures.html',

    ],
    eod_urls = [
      '/gw2-eod/',

    ],
    hotpof_urls = [
      '/succes/les-collections/armes-legendaires/',
			'/succes/les-collections/collections-de-specialisation/',
      '/maitrises/',
			'/halls-de-guilde/',
      '/points-de-heros/',
			'/optimisation-du-deverrouillage-des-maitrises.html',
			'/raids/',
      '/outils-gw2/decorations-de-hall-de-guilde.html',
			'/succes/les-collections/colifichets-legendaires/',
			'/precurseurs-saison-3.html',
      '/armes-des-brumes.html',
      '/meta-evenements-rentables/',
      '/farm-tas-de-graines-de-lin.html',
      '/les-coeurs-a-farmer.html',
      'page-test-3'
    ];

var tooltips = {
  'hot': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Heart of Thorns"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
  //'hot': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Heart of Thorns"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
  'pof': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Path of Fire"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
  //'pof': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Path of Fire"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
  'eod': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : End of Dragons"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
  'hotpof': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Heart of Thorns ou Path&nbsp;of&nbsp;Fire"><img alt="" src="data:image/png;base64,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" style="float: right; width: 42px; height: 28px;">'
};


function add_tooltip_to_breadcrumbs(a) {
  var $target = $('body #wrapper ol.breadcrumb');
  if($target.find('.hot-pof-icon').length == 0) {
      $target.append('<li class="hot-pof-icon" style="float:right;">'+a+'</li>');
  }
}

function _init_hotpofbreadcrumb(){
  hot_urls.forEach(function(e) {
    if(hot_pof_url_check.indexOf(e) >= 0) {
    	add_tooltip_to_breadcrumbs(tooltips['hot']);
    }
  });

  pof_urls.forEach(function(e) {
    if(hot_pof_url_check.indexOf(e) >= 0) {
    	add_tooltip_to_breadcrumbs(tooltips['pof']);
    }
  });
  eod_urls.forEach(function(e) {
    if(hot_pof_url_check.indexOf(e) >= 0) {
    	add_tooltip_to_breadcrumbs(tooltips['eod']);
    }
  });

  hotpof_urls.forEach(function(e) {
    if(hot_pof_url_check.indexOf(e) >= 0) {
    	add_tooltip_to_breadcrumbs(tooltips['hotpof']);
    }
  });
}


$( document ).ready(function() {
	_init_hotpofbreadcrumb();
});
