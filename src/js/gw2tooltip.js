
jQuery(document).ready(function($) {

  $('a[href*="db.gw2.fr/item/"], a[href*="v2.lebusmagique.fr/fr/items/"], a[href*="gw2treasures.com/item/"]').each(function(k, v) {
    var $target = $(v),
        href = $target.attr('href'),
        params = href.split('/'),
        id0 = params[params.length-1],
        id1 = params[params.length-2],
        id = null;

        if( !isNaN(parseInt(id0)) ) {
          id = parseInt(id0);
        } else if( !isNaN(parseInt(id1)) ) {
          id = parseInt(id1);
        } else {
          return;
        }

        if(id) {
          $.get('https://v2.lebusmagique.fr/fr/items/'+id+'?tooltip', function(item) {v
            $target
              .attr('href', 'https://v2.lebusmagique.fr/fr/items/'+id)
              .attr('target', '_blank')
              .addClass('rarity_' + item.rarity.toLowerCase())
              .prepend('<img src="'+ item.icon +'" />');
          });
        }

  });

  $('a[href*="db.gw2.fr/item/"], a[href*="v2.lebusmagique.fr/fr/items/"], a[href*="gw2treasures.com/item/"]').tooltipster({
        content: 'Chargement...',
        contentAsHTML: true,
        anchor: 'top-left',
        minWidth: 200,
        maxWidth: 350,
        delay: 0,
        animationDuration: 100,
        plugins: ['follower'],
        theme: ['tooltipster-borderless', 'tooltipster-borderless-custom'],
        functionBefore: function(instance, helper) {
            var $origin = $(helper.origin),
                url = $origin.attr('href');

            if ($origin.data('loaded') !== true) {

                $.get(url+'?tooltip', function(data) {
                    instance.content(data.html);
                    $origin.data('loaded', true);
                });
            }
        }
    });


  $('.tooltip').tooltipster();
});
