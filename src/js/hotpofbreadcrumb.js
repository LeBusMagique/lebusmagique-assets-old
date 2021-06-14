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
  'pof': '<a href="#" data-ext-tooltip="Vous avez besoin de l\'extension Guild Wars 2 : Path of Fire"><img alt="" src="data:image/png;base64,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" style="float: right; width: 28px; height: 28px;">',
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

  hotpof_urls.forEach(function(e) {
    if(hot_pof_url_check.indexOf(e) >= 0) {
    	add_tooltip_to_breadcrumbs(tooltips['hotpof']);
    }
  });
}


$( document ).ready(function() {
	_init_hotpofbreadcrumb();
});
