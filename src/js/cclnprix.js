$(function(){

	function getCoin(coin, object, asHtml){
		var multiplier = 1;

    object = typeof object !== 'undefined' ? object : null;
    asHtml = typeof asHtml !== 'undefined' ? asHtml : false;

		if (object !== null && object.data('multiplier') !== undefined) {
           multiplier = object.data('multiplier');
        }
		coin = coin * multiplier;

		var text=(coin%100)+'pc';
		var html=(coin%100)+'<img src="https://www.lebusmagique.fr/medias/images/20px-piece-de-bronze.png" alt="Pi&egrave;ces de Cuivre" />'; // AND : CorrigÃ© le pb d'accent
		if(coin>=100){
			var silver=(coin/100>>0)%100;
			html=silver+'<img src="https://www.lebusmagique.fr/medias/images/20px-piece-d-argent.png" alt="Pi&egrave;ces d\'Argent" />&nbsp;'+html; // AND : Corrigé le pb d'accent
			text=silver+'pa '+text;
		}
		if(coin>=10000){
			var gold=coin/10000>>0;
			html=gold+'<img src="https://www.lebusmagique.fr/medias/images/piecedor.png" alt="Pi&egrave;ces d\'Or" />&nbsp;'+html; // AND : Corrigé le pb d'accent
			text=gold+'po '+text;
		}

		return asHtml?html:text;
	}

	var elements={};

	$('.gw2ccln').each(function(){
		var id=+this.getAttribute('data-id');
		if(!id||parseInt(id)!=id){
			return;
		}
		if(!elements[id]){
			elements[id]=[];
		}
		elements[id].push({elem:this,info:this.getAttribute('data-info'), objJQuery: $(this)});
	});

	var ids=$.map(elements,function(o,i){return i;}).join(',');

	if(ids.length > 0) {
		$.getJSON('https://api.guildwars2.com/v2/commerce/prices?wiki=1&ids='+ids).done(function(data){
			$.each(data,function(index,item){
				var buyText='Plus haut ordre d\'achat par unité : '+getCoin(item.buys.unit_price);
				var sellText='Plus basse offre de vente par unité : '+getCoin(item.sells.unit_price);
				$.each(elements[item.id],function(){
					if(this.info=='buy'){
						this.elem.innerHTML=getCoin(item.buys.unit_price, this.objJQuery, true);
						this.elem.title=buyText+' ('+item.buys.quantity+' ordered)';
						this.elem.setAttribute('data-sort-value',item.buys.unit_price);
					} else if(this.info=='sell') {
						this.elem.innerHTML=getCoin(item.sells.unit_price, this.objJQuery, true);
						this.elem.title=sellText+' ('+item.sells.quantity+' listed)';
						this.elem.setAttribute('data-sort-value',item.sells.unit_price);
					} else {
						this.elem.innerHTML=getCoin(item.sells.unit_price, this.objJQuery, true);
						this.elem.title=sellText+' / '+buyText;
						var multiplier = (m = this.objJQuery.data('multiplier')) ? m : 1;
						this.elem.setAttribute('data-buys-total', item.sells.unit_price * multiplier);

						$('.gw2ccln-divide').each(function() {
							var $target = $(this);
							var uid = $(this).data('uid');
							var multiplier = $(this).data('multiplier');
							var total = 0;

							var buys = $('.gw2ccln[data-uid="'+uid+'"]').data('buys-total');
							if(typeof(buys) == 'number') {
								total = Math.round(buys / multiplier);
							}

							if(total) {
								$target.html( '≃&nbsp;' + getCoin(total, null, true) );
							}

						});

						$('.gw2ccln-multiply').each(function() {
							var $target = $(this);
							var uid = $(this).data('uid');
							var coeff = $(this).data('coeff');
							var total = 0;

							var buys = $('.gw2ccln[data-uid="'+uid+'"]').data('buys-total');
							if(typeof(buys) == 'number') {
								total = Math.round(buys * coeff);
							}

							if(total) {
								$target.html( '≃&nbsp;' + getCoin(total, null, true) );
							}

						});

					}
					if((this.info=='buy'&&!item.buys.quantity)||(this.info!='buy'&&!item.sells.quantity)){
						this.elem.style.opacity='.5';
						this.elem.innerHTML='Aucun en vente'; // AND : +++
					}


				});
			});
		});
	}

	var avgids=[];

	$('.gw2ccln-avg').each(function(){
		var $target = $(this);
		var ids=$(this).data('ids');
		var multiplier= (m = $(this).data('multiplier')) ? m : 1 ;
		if(typeof(ids) == 'undefined'){
			return;
		}

		ids = ids.split(',');

		$(ids).each(function(k, v) {
			if(avgids.indexOf(v) < 0) {
				avgids.push(parseInt(v));
			}
		});

		if(avgids.length > 0) {
			var ids = avgids.join(',');
			$.getJSON('https://api.guildwars2.com/v2/commerce/prices?wiki=1&ids='+ids).done(function(data){
				var total = data.length;
				var buys = 0;
				$.each(data, function(index,item){
					buys = buys + item.buys.unit_price;
				});

				var total = Math.round(buys*multiplier/total);

				$target.html('≃&nbsp;' + getCoin(total, null, true));
				$target.data('buys-total', total);

				$('.gw2ccln-avg-sum').each(function() {
					var $target = $(this);
					var uids = $(this).data('uids');
					var total = 0;
					var coeff = $target.data('coeff');
					uids = uids.split(',');
					$.each(uids, function(k, id) {
						var buys = $('.gw2ccln-avg[data-uid="'+id+'"]').data('buys-total');
						if(typeof(buys) == 'number') {
							total = buys + total;
						}
					});

					if(total) {
						if(coeff) {
							$target.html( '≃&nbsp;' + getCoin(Math.round(total * coeff), null, true) );
						} else {
							$target.html( '≃&nbsp;' + getCoin(total, null, true) );
						}
					}

				});

			});
		}

	});

});
