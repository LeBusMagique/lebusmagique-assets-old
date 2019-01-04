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
		var html=(coin%100)+'&nbsp;<img src="https://www.lebusmagique.fr/medias/images/20px-piece-de-bronze.png" alt="Pi&egrave;ces de Cuivre" />'; // AND : CorrigÃ© le pb d'accent
		if(coin>=100){
			var silver=(coin/100>>0)%100;
			html=silver+'&nbsp;<img src="https://www.lebusmagique.fr/medias/images/20px-piece-d-argent.png" alt="Pi&egrave;ces d\'Argent" />&nbsp;'+html; // AND : Corrigé le pb d'accent
			text=silver+'pa '+text;
		}
		if(coin>=10000){
			var gold=coin/10000>>0;
			html=gold+'&nbsp;<img src="https://www.lebusmagique.fr/medias/images/piecedor.png" alt="Pi&egrave;ces d\'Or" />&nbsp;'+html; // AND : Corrigé le pb d'accent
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
					}
					if((this.info=='buy'&&!item.buys.quantity)||(this.info!='buy'&&!item.sells.quantity)){
						this.elem.style.opacity='.5';
						this.elem.innerHTML='Aucun en vente'; // AND : +++
					}
				});
			});
		});
	}

});