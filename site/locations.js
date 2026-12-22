const offerLinks={"MLB5410852112": "https://www.mercadolivre.com.br/p/MLB24028629?pdp_filters=item_id%3AMLB5410852112", "MLB6194539818": "https://www.mercadolivre.com.br/p/MLB62391404?pdp_filters=item_id%3AMLB6194539818", "MLB6222715218": "https://www.mercadolivre.com.br/p/MLB64301351?pdp_filters=item_id%3AMLB6222715218", "MLB7380710256": "https://www.mercadolivre.com.br/p/MLB21970707?pdp_filters=item_id%3AMLB7380710256", "MLB5516112871": "https://www.mercadolivre.com.br/p/MLB80271897?pdp_filters=item_id%3AMLB5516112871", "MLB5540708573": "https://www.mercadolivre.com.br/p/MLB54982411?pdp_filters=item_id%3AMLB5540708573"}
function offerUrl(id){
 return offerLinks[id]||(/^MLB\d+$/.test(id)?'https://produto.mercadolivre.com.br/MLB-'+id.slice(3)+'-_JM':'')
}
