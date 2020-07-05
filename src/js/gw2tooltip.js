Object.defineProperty(Array.prototype, 'chunk', {
  value: function(chunkSize) {
    var R = [];
    for (var i = 0; i < this.length; i += chunkSize)
      R.push(this.slice(i, i + chunkSize));
    return R;
  }
});


jQuery(document).ready(function($) {

  var ids = new Array();

  $('a[href*="db.gw2.fr/item/"], a[href*="v2.lebusmagique.fr/fr/items/"], a[href*="gw2treasures.com/item/"]').each(function(k, v) {
    var $target = $(v),
        href = $target.attr('href'),
        params = href.split('/'),
        id0 = params[params.length-1],
        id1 = params[params.length-2],
        id = null;

        if( !isNaN(parseInt(id0)) ) {
          id = parseInt(id0);
          if(ids.indexOf(id) < 0) {
            ids.push(id);
          }
        } else if( !isNaN(parseInt(id1)) ) {
          id = parseInt(id1);
          if(ids.indexOf(id) < 0) {
            ids.push(id);
          }
        } else {
          return;
        }

        if(id) {
          $target
            .attr('href', 'https://v2.lebusmagique.fr/fr/items/'+id)
            .attr('target', '_blank')
            .attr('data-item-id', id);
        }

  });

  $('a[href*="v2.lebusmagique.fr/en/items/"]').each(function(k, v) {
    var $target = $(v),
        href = $target.attr('href'),
        params = href.split('/'),
        id0 = params[params.length-1],
        id1 = params[params.length-2],
        id = null;

        if( !isNaN(parseInt(id0)) ) {
          id = parseInt(id0);
          if(ids.indexOf(id) < 0) {
            ids.push(id);
          }
        } else if( !isNaN(parseInt(id1)) ) {
          id = parseInt(id1);
          if(ids.indexOf(id) < 0) {
            ids.push(id);
          }
        } else {
          return;
        }

        if(id) {
          $target
            .attr('href', 'https://v2.lebusmagique.fr/en/items/'+id)
            .attr('target', '_blank')
            .attr('data-item-id', id);
        }

  });

  if(ids) {
    var items = ids.chunk(100);
    var _items = new Array();

    $(items).each(function(i, ids) {
      var _ids = ids.join(',');
      $.get('https://api.guildwars2.com/v2/items?ids='+_ids, function(data) {
        if(data) {
          $(data).each(function(k, v) {
            $('a[data-item-id="'+v.id+'"]').addClass('rarity_'+v.rarity.toLowerCase()).prepend('<img src="'+v.icon+'" />');
          });
        }
      });
    });
  }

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

    $('a[href*="v2.lebusmagique.fr/en/items/"]').tooltipster({
        content: 'Loading...',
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
