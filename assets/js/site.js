'use strict';
const visuels={"a0": "assets/images/a0.webp", "a1": "assets/images/a1.webp", "a2": "assets/images/a2.webp", "a3": "assets/images/a3.webp", "a4": "assets/images/a4.webp", "a5": "assets/images/a5.webp", "a6": "assets/images/a6.webp", "b1": "assets/images/b1.webp", "b2": "assets/images/b2.webp", "b3": "assets/images/b3.webp", "b4": "assets/images/b4.webp", "b5": "assets/images/b5.webp", "b6": "assets/images/b6.webp", "b7": "assets/images/b7.webp", "d1": "assets/images/d1.webp", "d2": "assets/images/d2.webp", "d3": "assets/images/d3.webp", "m0": "assets/images/m0.webp", "m1": "assets/images/m1.webp", "m2": "assets/images/m2.webp", "m3": "assets/images/m3.webp", "m4": "assets/images/m4.webp", "maison": "assets/images/maison.webp", "n1": "assets/images/n1.webp", "n2": "assets/images/n2.webp", "n3": "assets/images/n3.webp", "n4": "assets/images/n4.webp", "n5": "assets/images/n5.webp", "n6": "assets/images/n6.webp", "rencontre-famille": "assets/images/rencontre-famille.webp", "salon-famille": "assets/images/salon-famille.webp", "t0": "assets/images/t0.webp", "t1": "assets/images/t1.webp", "t2": "assets/images/t2.webp", "t3": "assets/images/t3.webp", "t4": "assets/images/t4.webp", "t5": "assets/images/t5.webp", "t6": "assets/images/t6.webp", "t7": "assets/images/t7.webp", "t8": "assets/images/t8.webp"};
const memorise={getItem:n=>sessionStorage.getItem(n),setItem:(n,v)=>sessionStorage.setItem(n,v),removeItem:n=>sessionStorage.removeItem(n)};

const packCard="<article class=\"product product-a\"><div class=\"shot pair\"><a href=\"ensembles--ahlan-wa-sahlan.html\" tabindex=\"-1\" aria-hidden=\"true\"><img src=\"assets/images/a1.webp\" alt=\"Pack أهلا و سهلا — plateau et bonbonnière sur fond blanc\" class=\"studio\" width=\"1024\" height=\"1024\" loading=\"eager\"><img src=\"assets/images/a2.webp\" alt=\"Pack أهلا و سهلا — plateau et bonbonnière en situation\" class=\"scene\" width=\"1024\" height=\"1024\" loading=\"lazy\"></a><button type=\"button\" class=\"iconbtn fav\" aria-label=\"Enregistrer Pack أهلا و سهلا — plateau et bonbonnière\" data-fav=\"a\" aria-pressed=\"false\"><svg class=\"i i-heart\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M12 21C9 18.3 2 13.9 2 8.25A5.23 5.23 0 0 1 12 6a5.23 5.23 0 0 1 10 2.25C22 13.9 15 18.3 12 21Z\"/></svg></button><button type=\"button\" class=\"switchView\" data-switch aria-pressed=\"false\" aria-label=\"Vue en situation, Pack Ahlan wa Sahlan\"><svg class=\"i i-scene\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 16l5-5 4 4 6-7 5 5M10 8a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z\"/></svg></button><span class=\"packFlag\">Sélection KRIAAHOME</span></div><a class=\"name\" href=\"ensembles--ahlan-wa-sahlan.html\">Pack Ahlan wa Sahlan <svg class=\"i i-right\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M9 5l7 7-7 7\"/></svg></a><div class=\"packItem\">Plateau et bonbonnière</div><div class=\"packCost\"><strong>100,000 DT</strong> <del aria-label=\"Prix séparé 119,800 DT\">119,800 DT</del></div><div class=\"packPerk\">Économie de 19,800 DT · Livraison offerte</div><div class=\"packActions\" ><button type=\"button\" class=\"btn packGold\" data-add=\"a\" data-resume>Acheter — 100,000 DT</button><button type=\"button\" class=\"btn packOutline\" data-add=\"a\"><svg class=\"i i-bag\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M4.5 7h15l1.2 14h-17.4z M8.5 8V5.5a3.5 3.5 0 0 1 7 0V8\"/></svg>Ajouter au panier</button></div></article>",cities={"Ariana":"Ariana|La Soukra|Raoued|Ettadhamen|Mnihla|Kalaat el-Andalous|Sidi Thabet","Béja":"Béja|Testour|Téboursouk|Nefza|Medjez el-Bab|Amdoun|Goubellat|Thibar","Ben Arous":"Ben Arous|Radès|Mégrine|Hammam Lif|Hammam Chott|El Mourouj|Ezzahra|Bou Mhel|Fouchana|Mohamedia|Mornag","Bizerte":"Bizerte|Menzel Bourguiba|Menzel Jemil|Mateur|Ras Jebel|Sejnane|Ghar El Melh|Zarzouna|Utique|Joumine|Tinja|Ghezala","Gabès":"Gabès|El Hamma|Métouia|Mareth|Matmata|Ghannouch|Nouvelle Matmata|Menzel El Habib","Gafsa":"Gafsa|Métlaoui|Redeyef|Moularès|El Guettar|El Ksar|Sened|Mdhilla|Belkhir","Jendouba":"Jendouba|Tabarka|Aïn Draham|Bousalem|Ghardimaou|Fernana|Oued Meliz|Balta-Bou Aouane","Kairouan":"Kairouan|Haffouz|Hajeb El Ayoun|Chebika|Bou Hajla|Oueslatia|Sbikha|Nasrallah|El Alâa|Cherarda","Kasserine":"Kasserine|Sbeïtla|Thala|Fériana|Sbiba|Foussana|Haïdra|El Ayoun|Hassi El Ferid|Jedelienne|Majel Bel Abbès","Kébili":"Kébili|Douz|Souk Lahad|El Faouar|Rjim Maatoug","Kef":"Le Kef|Dahmani|Tajerouine|Sakiet Sidi Youssef|Le Sers|Nebeur|Kalaat Senan|Kalaat Khasba|Jérissa|El Ksour","Mahdia":"Mahdia|Ksour Essef|Chebba|El Jem|Bou Merdès|Melloulèche|Rejiche|Sidi Alouane|Hiboun|Chorbane|Ouled Chamekh|Essouassi","Manouba":"Manouba|Den Den|Douar Hicher|Oued Ellil|Mornaguia|Tebourba|Djedeida|Borj El Amri|El Battan","Médenine":"Médenine|Djerba Houmt Souk|Djerba Midoun|Djerba Ajim|Zarzis|Ben Gardane|Beni Khedache|Sidi Makhlouf","Monastir":"Monastir|Moknine|Ksar Hellal|Sahline|Jemmal|Téboulba|Bekalta|Ksibet el-Médiouni|Bembla|Sayada|Béni Hassen|Ouerdanine|Zéramdine","Nabeul":"Nabeul|Hammamet|Dar Chaâbane El Fehri|Kélibia|Korba|Menzel Temime|Grombalia|Soliman|Béni Khalled|El Haouaria|Menzel Bouzelfa|Béni Khiar|Bou Argoub|Takelsa|El Mida|Hammam Ghezèze","Sfax":"Sfax|Sakiet Ezzit|Sakiet Eddaïer|Chihia|Gremda|El Aïn|Thyna|El Hencha|Agareb|Jebiniana|Kerkennah|Mahres|Skhira|Bir Ali Ben Khalifa|El Amra|Menzel Chaker","Sidi Bouzid":"Sidi Bouzid|Regueb|Meknassy|Menzel Bouzaiane|Jilma|Bir El Hafey|Sidi Ali Ben Aoun|Cebbala|Mezzouna|Ouled Haffouz|Souk Jedid","Siliana":"Siliana|Makthar|Bou Arada|Gaâfour|El Krib|Bargou|Rouhia|Kesra|El Aroussa|Sidi Bou Rouis","Sousse":"Sousse|Hammam Sousse|Akouda|Kantaoui|Hergla|Kalaa Kebira|Kalaa Seghira|Msaken|Enfidha|Sidi Bou Ali|Bouficha|Kondar|Sidi El Hani","Tataouine":"Tataouine|Ghomrassen|Remada|Bir Lahmar|Dhehiba|Smâr","Tozeur":"Tozeur|Nefta|Degache|Tameghza|Hazoua","Tunis":"Tunis|La Marsa|Carthage|Le Kram|La Goulette|Le Bardo|Sidi Bou Saïd|El Menzah|El Manar|Les Berges du Lac|L’Aouina|Aïn Zaghouan|El Omrane|El Ouardia|Cité El Khadra|Sidi Hassine|Séjoumi|Bab Bhar|Bab Souika|La Médina","Zaghouan":"Zaghouan|El Fahs|Bir Mcherga|Zriba|Nadhour|Saouaf"},paths={"scene":"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 16l5-5 4 4 6-7 5 5M10 8a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z","menu":"M3 6h18M3 12h18M3 18h18","close":"M5 5l14 14M5 19L19 5","search":"M20.8 20.8l-5-5 M18 10.3a7.7 7.7 0 1 1-15.4 0 7.7 7.7 0 1 1 15.4 0","bag":"M4.5 7h15l1.2 14h-17.4z M8.5 8V5.5a3.5 3.5 0 0 1 7 0V8","heart":"M12 21C9 18.3 2 13.9 2 8.25A5.23 5.23 0 0 1 12 6a5.23 5.23 0 0 1 10 2.25C22 13.9 15 18.3 12 21Z","plus":"M4 12h16M12 4v16","minus":"M4 12h16","left":"M14.8 5l-7 7 7 7","right":"M9 5l7 7-7 7","down":"M5 9l7 7 7-7","truck":"M2 17V5h12v12H8m-6 0h2 M14 9h4l4 5v3h-2m-4 0h-2M8 17.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0","phone":"M6 2.5H4A2 2 0 0 0 2 5C3.2 14 10 21 19 22a2 2 0 0 0 2.5-2v-3a1.6 1.6 0 0 0-1.4-1.7L16 14l-2.4 2.2A16 16 0 0 1 7.8 10L10 8l-1.6-4A2.5 2.5 0 0 0 6 2.5Z","pin":"M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-4.5-.5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z","cash":"M2 5.5h20v13H2zM6 9h.1M18 15h.1M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z","zoom":"M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM7 10.5h7M10.5 7v7","check":"M4 13l5 5L20 6","mail":"M2 5h20v14H2zM2 6l10 8L22 6","wa":"M21.8 11.7a9.8 9.8 0 0 1-14.4 8.7L2 22l1.6-5.2a9.85 9.85 0 1 1 18.2-5.1Z","ig":"M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17.6 6.4h.05","fb":"M14 22v-9h3l.6-3.5H14V7.1c0-1.3.5-2 2.2-2h1.6V2h-3.2C11 2 10 4.4 10 7.2v2.3H7V13h3v9","tt":"M14 2h2c.4 3 2.1 5.2 5.1 5.5v3a10 10 0 0 1-5.1-1.7v6.6A6.6 6.6 0 1 1 9.5 9v3.2a3.3 3.3 0 1 0 3.2 3.3V2z"},catalog={"a":{"key":"a","sku":"PACK-AH","title":"Pack أهلا و سهلا — plateau et bonbonnière","price":100000,"dims":"Plateau 45 × 25 cm ; bonbonnière 31 × 20 cm","material":"MDF stratifié, poignées en métal doré et couvercle en plexiglas transparent","finish":"Aspect noyer, détails dorés","care":"Essuyer avec un chiffon doux légèrement humide puis sécher. Ne pas immerger. Pas de produit abrasif ni d'alcool sur le couvercle.","includes":"1 plateau ; 1 bonbonnière avec couvercle","source":"https://kriaahome.com/products/pack-ahlan-wa-sahlan","available":true,"components":{"t":1,"b":1},"name":"Pack أهلا و سهلا — plateau et bonbonnière","url":"ensembles--ahlan-wa-sahlan.html","cat":"ensembles","images":["a1","a2","a0","a4","a3","a6","a5"],"related":"","copy":"Deux pièces assorties portent le même mot de bienvenue en calligraphie coufique. Une attention à offrir pour un mariage ou une première maison."},"n":{"key":"n","sku":"BON-NOUR-20","title":"Bonbonnière Nour – médaillon arabesque","price":33900,"dims":"20 × 20 cm","material":"MDF stratifié, métal doré, couvercle acrylique","finish":"Aspect noyer, médaillon arabesque doré, détails dorés","care":"Essuyer avec un chiffon doux légèrement humide. Ne pas immerger ni passer au lave-vaisselle. Éviter l'alcool et les produits abrasifs sur le couvercle.","includes":"1 bonbonnière avec couvercle acrylique","source":"https://kriaahome.com/products/bonbonniere-nour-finition-bois-et-dore","available":true,"name":"Bonbonnière Nour","url":"produits--bonbonniere-nour.html","cat":"bonbonnieres","images":["n1","n2","n3","n4","n5","n6"],"related":"dt","copy":"Un médaillon arabesque apparaît au centre de la base carrée. Sa finition aspect noyer fait ressortir l’éclat des poignées et du bouton transparent."},"d":{"key":"d","sku":"MOU-NOUR-26","title":"Boîte à mouchoirs Nour","price":39900,"dims":"26 × 16 cm","material":"MDF stratifié","finish":"Aspect noyer, frise arabesque dorée découpée au laser","care":"Essuyer avec un chiffon doux légèrement humide, puis sécher. Ne pas immerger.","includes":"1 boîte à mouchoirs","source":"https://kriaahome.com/products/boite-a-mouchoirs-nour","available":true,"name":"Boîte à mouchoirs Nour","url":"produits--boite-a-mouchoirs-nour.html","cat":"boites-a-mouchoirs","images":["d1","d2","d3"],"related":"nm","copy":"Sur une console ou une table de chevet, la boîte habille les mouchoirs d’une frise ajourée. La finition aspect noyer s’accorde aux pièces de la collection Nour."},"t":{"key":"t","sku":"P1AH","title":"Plateau أهلا و سهلا","price":64900,"dims":"45 × 25 cm","material":"MDF stratifié, poignées en métal doré","finish":"Aspect noyer, détails dorés","care":"Essuyer avec un chiffon doux légèrement humide, puis sécher. Ne pas immerger. Ne pas utiliser comme planche à découper.","includes":"1 plateau","source":"https://kriaahome.com/products/plateau-%D8%A3%D9%87%D9%84%D8%A7-%D9%88-%D8%B3%D9%87%D9%84%D8%A7","available":true,"name":"Plateau Ahlan wa Sahlan","url":"produits--plateau-ahlan-wa-sahlan.html","cat":"plateaux","images":["t1","t4","t2","t0","t6","t3","t8","t5","t7"],"related":"bn","copy":"Les mots « أهلا و سهلا » souhaitent la bienvenue à vos invités. Découpés en écriture coufique, ils longent les poignées dorées et la double rainure du plateau."},"b":{"key":"b","sku":"BAH","title":"Bonbonnière أهلا و سهلا","price":54900,"dims":"31 × 20 cm","material":"MDF stratifié, métal doré, couvercle acrylique","finish":"Aspect noyer, détails dorés","care":"Essuyer avec un chiffon doux légèrement humide, puis sécher. Ne pas immerger. Pas d'alcool ni d'abrasif sur le couvercle.","includes":"1 plateau et 1 couvercle transparent","source":"https://kriaahome.com/products/bonbonniere-%D8%A3%D9%87%D9%84%D8%A7-%D9%88-%D8%B3%D9%87%D9%84%D8%A7","available":true,"name":"Bonbonnière Ahlan wa Sahlan","url":"produits--bonbonniere-ahlan-wa-sahlan.html","cat":"bonbonnieres","images":["b2","b5","b1","b6","b3","b4","b7"],"related":"tm","copy":"Le pompon se soulève avec le couvercle transparent. À côté des douceurs, les lettres de « أهلا و سهلا » reprennent le motif du plateau de la même collection."},"m":{"key":"m","sku":"BB 20/15","title":"Bonbonnière Médina – médaillon arabesque","price":41900,"dims":"20 × 15 cm","material":"MDF stratifié, couvercle en plexiglas transparent, poignées en métal doré, bouton cristal","finish":"Aspect noyer, médaillon arabesque doré, liseré doré","care":"Essuyer avec un chiffon doux légèrement humide, puis sécher. Ne pas immerger. Nettoyer le couvercle plexiglas avec un chiffon doux et sec pour éviter les rayures.","includes":"1 bonbonnière avec couvercle plexiglas. Douceurs non incluses.","source":"https://kriaahome.com/products/bb-2015","available":true,"name":"Bonbonnière Médina","url":"produits--bonbonniere-medina.html","cat":"bonbonnieres","images":["m0","m1","m4","m2","m3"],"related":"tn","copy":"Un format rectangulaire pour la table basse. Sous le couvercle en plexiglas, le motif arabesque fait écho à la lumière du bouton en cristal."}},mobileMenu="<div class=\"menu\"><button type=\"button\" class=\"textline\" data-open=\"search\">Rechercher une pièce</button><a href=\"index.html\">Accueil</a><a href=\"boutique.html\">Boutique</a><a href=\"ensembles.html\">Ensembles</a><a href=\"notre-histoire.html\">Notre histoire</a><a href=\"professionnels.html\">Professionnels</a><a href=\"contact.html\">Contact</a><a href=\"ensembles--ahlan-wa-sahlan.html\">Pack Ahlan wa Sahlan</a><details><summary>Nos collections</summary><a href=\"plateaux.html\">Plateaux</a><a href=\"bonbonnieres.html\">Bonbonnières</a><a href=\"ensembles.html\">Ensembles</a><a href=\"boites-a-mouchoirs.html\">Boîtes à mouchoirs</a><a href=\"ahlan-wa-sahlan.html\">Ahlan wa Sahlan</a><a href=\"nour.html\">Nour</a></details><a href=\"guides.html\">Nos conseils</a><a href=\"questions.html\">Questions fréquentes</a><a href=\"tel:+21626658542\"><svg class=\"i i-phone\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M6 2.5H4A2 2 0 0 0 2 5C3.2 14 10 21 19 22a2 2 0 0 0 2.5-2v-3a1.6 1.6 0 0 0-1.4-1.7L16 14l-2.4 2.2A16 16 0 0 1 7.8 10L10 8l-1.6-4A2.5 2.5 0 0 0 6 2.5Z\"/></svg> 26 658 542</a></div>";
function icon(id){return `<svg class="i i-${id}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/>${id=='wa'?'<path stroke="none" fill="currentColor" d="M7.8 6.5c-.4 0-1.6 1.1-1.6 2.5 0 1.4 1.1 3 2.8 4.9 1.9 2 4.9 3.4 6.6 3.3 1.6-.1 2.6-1.5 2.5-2.5-.1-.4-2.9-1.8-3.3-1.7-.4 0-1.1 1.4-1.6 1.4-1.5-.4-4-2.8-4-3.6 0-.3 1.1-1 1.1-1.4 0-.4-1-2.8-1.3-2.9Z"/>':''}</svg>`}
function money(m){return (m/1000).toFixed(3).replace('.',',')+' DT'}
function photo(f,alt,cls='',eager=false){return `<img src="${visuels[f]}" alt="${alt}" class="${cls}" width="1024" height="1024" ${eager?'loading="eager"':'loading="lazy"'}>`}
function action(id,title,code,cls=''){return `<button type="button" class="iconbtn ${cls}" aria-label="${title}" ${code}>${icon(id)}</button>`}
function fav(k){return action('heart',`Enregistrer ${catalog[k].name}`,`data-fav="${k}" aria-pressed="false"`,'fav')}
function switchView(label,wide=false){
 return `<button type="button" class="switchView" data-switch aria-pressed="false" aria-label="Vue en situation, ${label}">${icon('scene')}${wide?'<span>En situation</span>':''}</button>`
}
function paired(k,first=false){
 const p=catalog[k]
 return photo(p.images[0],p.name+' sur fond blanc','studio',first)+photo(k==='a'?'a2':p.images[1],p.name+' en situation','scene')
}
function card(k,eager=false,showBasket=true){
 if(k==='a')return packCard
 const p=catalog[k]
 return `<article class="product product-${k}"><div class="shot pair"><a href="${p.url}" tabindex="-1" aria-hidden="true">${paired(k,eager)}</a>${fav(k)}${showBasket&&p.available?action('plus','Ajouter au panier, '+p.name,`data-add="${k}"`,'quick'):''}${switchView(p.name)}</div><a class="name" href="${p.url}">${p.name}</a><div class="cost">${money(p.price)}</div></article>`
}
function cards(ids,top=false){return [...ids].map(k=>card(k,top)).join('')}
function whatsapp(query=''){return 'https://wa.me/21626658542?text='+encodeURIComponent('Bonjour KRIAAHOME'+(query?', '+query:''))}

const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>Array.from(r.querySelectorAll(s))
const current=catalog[document.body.dataset.key],drawer=$('#drawer'),zoom=$('#zoom')
const valid=k=>Object.hasOwn(catalog,k)&&catalog[k].available
const normalize=s=>s.normalize("NFD").replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim()
// Les pages ouvertes avant le lancement du pack excluaient la référence « a ».
// Importer leur panier une fois, puis isoler les écritures du nouveau catalogue.
const legacyKey="kriaahome-v1",storeKey="kriaahome-v2"
let bag={},wishes=[],quantity=1,slide=0,draft={},mode=''
function restore(){
 try{
 const saved=memorise.getItem(storeKey)
 const legacy=saved===null?memorise.getItem(legacyKey):null
 const value=JSON.parse(saved||legacy||'{}')
 bag=Object.fromEntries(Object.entries(value.bag||{}).filter(([k,v])=>valid(k)&&Number.isSafeInteger(v)&&v>0))
 wishes=(value.wishes||[]).filter(valid)
 if(legacy!==null){
  memorise.setItem(storeKey,JSON.stringify({bag,wishes}))
  memorise.removeItem(legacyKey)
 }
 }catch{}
 sync()
}
function persist(){
 try{memorise.setItem(storeKey,JSON.stringify({bag,wishes}))}catch{}
 sync()
}
function sync(){
 all('[data-fav]').forEach(btn=>{let k=btn.dataset.fav,yes=wishes.includes(k);btn.setAttribute('aria-pressed',String(yes));btn.setAttribute('aria-label',(yes?'Retirer des favoris, ':'Enregistrer ')+catalog[k].name)})
 for(let [id,n] of [['cart',Object.values(bag).reduce((a,b)=>a+b,0)],['favorites',wishes.length]]){
 let button=$(`[data-open="${id}"]`)
 if(n)button.dataset.count=n
 else delete button.dataset.count
 button.setAttribute('aria-label',(id=='cart'?'Mon panier':'Mes favoris')+(n?' ('+n+')':''))
 }
}
restore()
window.addEventListener('pageshow',restore)
window.addEventListener('storage',e=>{
 if(e.key!==storeKey)return
 restore()
 if(!drawer.open||sending)return
 if(mode==='cart')cart(true)
 if(mode==='order')order()
 if(mode==='favorites')favorites()
})
function pop(title,body,foot='',name=''){
 mode=name
 drawer.dataset.panel=name
 drawer.innerHTML=`<div class="panelHead"><h2 id="panelTitle" tabindex="-1">${title}</h2>${action('close','Fermer','data-close')}</div><div class="panelBody">${body}</div>${foot?`<div class="panelFoot">${foot}</div>`:''}`
 if(!drawer.open)drawer.showModal()
 $('#panelTitle').focus({preventScroll:true})
 sync()
}
drawer.addEventListener("cancel",e=>{if(sending)e.preventDefault()})
drawer.addEventListener("close",()=>{mode='';draft={};drawer.innerHTML=''})
for(let d of [drawer,zoom])d.addEventListener("click",e=>{if(!sending&&e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()})
function empty(id,text){return `<div class="empty">${icon(id)}<p>${text}</p><a class="btn" href="boutique.html">Découvrir la boutique</a></div>`}
function favorites(){pop('Mes favoris',wishes.length?`<div class="grid">${cards(wishes)}</div>`:empty('heart','Retrouvez ici les pièces que vous aimez.'),'','favorites')}
const assortment=[...'atbnmd'].filter(valid)
function search(){
 pop('Rechercher',`<label for="query">Nom, collection ou type de pièce</label><input id="query" type="search" placeholder="Plateau, Nour, bonbonnière…" autocomplete="off"><h3 id="total" class="searchTitle" aria-live="polite"></h3><div id="matches"></div>`,'','search')
 const q=$('#query')
 function fill(){
 let words=normalize(q.value).split(' ').filter(Boolean)
 let matched=[...assortment].filter(k=>{let p=catalog[k],hay=normalize([p.name,p.cat,p.title,p.copy,p.dims,p.material,p.sku,k=='a'?'pack ahlan wa sahlan ensemble coffret cadeau':k=='d'?'boite mouchoir':''].join(' '));return words.every(w=>hay.includes(w))})
 $('#total').textContent=words.length?`${matched.length} pièce${matched.length==1?'':'s'}`:'Toutes les pièces'
 $('#matches').innerHTML=matched.length?`<div class="grid">${cards(matched)}</div>`:`<p>Aucune pièce trouvée. Essayez « plateau » ou « Nour ».</p><a class="textlink" href="boutique.html">Voir la boutique</a>`
 sync()
 }
 q.addEventListener('input',fill);fill();q.focus()
}
function totals(){
 const sub=Object.entries(bag).reduce((s,[k,n])=>s+catalog[k].price*n,0)
 const fee=sub>0&&sub<100000?8000:0
 return {sub,fee,grand:sub+fee}
}
function receipt(){
 let {sub,fee,grand}=totals()
 return `<div class="total"><span>Sous-total</span><span>${money(sub)}</span></div><div class="total"><span>Livraison</span><span>${fee?money(fee):'Offerte'}</span></div><div class="total grand" aria-live="polite"><span>Total à la livraison</span><b>${money(grand)}</b></div>`
}
function cart(keep=false){
 let y=keep?$('.panelBody',drawer)?.scrollTop:0
 let rows=Object.entries(bag)
 if(!rows.length)return pop('Mon panier',empty('bag','Votre panier est vide.'),'','cart')
 let {sub,grand}=totals(),left=100000-sub
 let parts=rows.map(([k,n])=>{
 let p=catalog[k]
 return `<div class="cartLine"><a href="${p.url}"><span class="mini pair">${paired(k)}</span></a><div><a href="${p.url}">${p.name}</a><b>${money(p.price*n)}</b><div class="row"><div class="counter">${action('minus','Diminuer la quantité de '+p.name,`data-change="${k}" data-inc="-1"${n==1?' disabled':''}`)}<output>${n}</output>${action('plus','Augmenter la quantité de '+p.name,`data-change="${k}" data-inc="1"`)}</div><button class="textlink" data-remove="${k}" aria-label="Retirer ${p.name} du panier">Retirer</button></div></div></div>`
 }).join('')
 let suggestions=[...new Set(rows.flatMap(([k])=>[...catalog[k].related]))].filter(k=>!bag[k]&&valid(k))
 suggestions.sort((a,b)=>Number(catalog[b].price>=left)-Number(catalog[a].price>=left))
 let extra=suggestions.slice(0,2).map(k=>{
 let p=catalog[k]
 return `<div class="upsell"><a href="${p.url}"><span class="mini pair">${paired(k)}</span></a><div><a href="${p.url}">${p.name}</a><b>${money(p.price)}</b></div>${action('plus','Ajouter '+p.name,`data-add="${k}"`)}</div>`}).join('')
 pop('Mon panier',`<div class="progress"><p>${icon('truck')} ${left>0?'Plus que '+money(left)+' pour la livraison offerte':'La livraison est offerte'}</p><div class="bar"><div style="width:${Math.min(sub/1000,100)}%"></div></div></div>${parts}${extra?`<h3 class="cross">Complétez votre sélection</h3>${extra}`:''}`,`${receipt()}<button class="btn" data-open="order">Commander — ${money(grand)}</button><button class="back" data-close>Continuer mes achats</button>`,'cart')
 if(y)$('.panelBody',drawer).scrollTop=y
}
function options(arr){return arr.map(c=>`<option>${c}</option>`).join('')}
const back=(text,where)=>`<button type="button" class="textline" data-open="${where}">${icon('left')} ${text}</button>`
function summary(){return Object.entries(bag).map(([k,n])=>`<div class="total"><span>${n} × ${catalog[k].name}</span><b>${money(n*catalog[k].price)}</b></div>`).join('')}

const messages={
 full:'Indiquez votre nom et votre prénom.',
 phone:'Numéro de téléphone tunisien attendu (8 chiffres)',
 region:'Choisissez votre gouvernorat.',
 town:'Indiquez votre ville ou votre localité.',
 addr:'Précisez votre adresse de livraison.',
 notes:'Limitez vos instructions à 400 caractères.'
}
let sending=false,attemptId=''
const digits=value=>value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'')
function phoneDigits(value){
 let n=digits(value)
 if(n.startsWith('00216'))n=n.slice(5)
 else if(n.startsWith('216')&&(n.length===11||value.trim().startsWith('+')))n=n.slice(3)
 return n
}
function order(){
 if(!totals().sub)return cart()
 const {grand,fee}=totals(), itemCount=Object.values(bag).reduce((a,b)=>a+b,0)
 const items=Object.entries(bag).map(([k,n])=>`<li><img src="${visuels[catalog[k].images[0]]}" alt="" width="50" height="50"><span>${n} × ${catalog[k].name}</span><b>${money(catalog[k].price*n)}</b></li>`).join('')
 const shipping=fee?money(fee):'Offerte'
 const body=`<div class="orderBar">${back('Retour au panier','cart')}<span>${itemCount} article${itemCount>1?'s':''}</span></div>
 <ul class="orderedItems">${items}</ul><div class="deliveryLine"><span>${icon('truck')} Livraison en 24 à 48 h</span><b>${shipping}</b></div>
 <form id="cod" class="checkout" method="post" novalidate>
 <div><label for="full">Nom et prénom</label><input id="full" name="full" required maxlength="100" autocomplete="name" autocapitalize="words" enterkeyhint="next" dir="auto"></div>
 <div><label for="phone">Numéro de téléphone</label><div class="phone"><span>+216</span><input id="phone" name="phone" type="tel" placeholder="XX XXX XXX" required autocomplete="tel-national" inputmode="tel" enterkeyhint="next" dir="ltr"></div></div>
 <div><label for="region">Gouvernorat</label><select id="region" name="region" required autocomplete="address-level1"><option value="">Choisir un gouvernorat</option>${options(Object.keys(cities))}</select></div>
 <div><label for="town">Ville / Localité</label><input id="town" name="town" list="towns" required maxlength="100" autocomplete="address-level2" placeholder="Choisir ou écrire votre ville" enterkeyhint="next" dir="auto"><datalist id="towns"></datalist></div>
 <div><label for="addr">Adresse de livraison</label><textarea id="addr" name="addr" rows="2" maxlength="260" required autocomplete="street-address" placeholder="Numéro, rue, quartier" dir="auto"></textarea></div>
 <div><label for="notes">Instructions (facultatif)</label><textarea id="notes" name="notes" rows="2" maxlength="400" placeholder="Par exemple, appeler avant de livrer" dir="auto"></textarea></div>
 <p class="dataInfo">L’atelier utilise vos coordonnées pour confirmer et livrer votre commande. <a href="confidentialite.html" target="_blank" rel="noopener">Confidentialité</a></p>
 <a class="textline orderHelp" href="tel:+21626658542">${icon('phone')} Besoin d’aide ? 26 658 542</a></form>`

 pop('Votre commande',body,`<p class="error" id="sendError" role="alert"></p><p class="cashNote">Vous paierez uniquement à la réception, en espèces.</p><button class="btn" type="submit" form="cod" id="submitOrder">Confirmer ma commande <span>— ${money(grand)}</span></button>`,'order')
 const form=$('#cod'),f=form.elements,submit=$('#submitOrder'),sendError=$('#sendError')
 for(const key of Object.keys(messages)){
  const field=f[key]
  field.value=draft[key]||''
  field.setAttribute('aria-describedby',key+'Error')
  field.closest('div:not(.phone)').insertAdjacentHTML('beforeend',`<p class="fieldError" role="alert" id="${key}Error"></p>`)
 }
 const towns=()=>{$('#towns').innerHTML=options(cities[f.region.value]?.split('|')||[])}
 towns()
 function remember(){
   draft=Object.fromEntries(new FormData(form))
 }
 f.region.onchange=()=>{
   towns()
   remember()
 }
 f.phone.oninput=()=>{
   const value=f.phone.value
   const n=phoneDigits(value)
   const pos=f.phone.selectionStart
   const tail=digits(value.slice(pos)).length
   f.phone.value=[n.slice(0,2),n.slice(2,5),n.slice(5)].filter(Boolean).join(" ")
   if(tail){
     let i=f.phone.value.length,j=tail
     while(i&&j)if(/\d/.test(f.phone.value[--i]))j--
     f.phone.setSelectionRange(i,i)
   }
 }
 form.oninput=e=>{
  const key=e.target.name
  if(Object.hasOwn(messages,key)){
    f[key].removeAttribute('aria-invalid')
    $('#'+key+'Error').textContent=''
  }
  remember()
  sendError.textContent=''
 }
 function flag(key){
  const field=f[key]
  field.setAttribute('aria-invalid','true')
  $('#'+key+'Error').textContent=messages[key]
  field.focus({preventScroll:true})
  field.scrollIntoView({block:'center'})
 }
 function busy(yes){
  sending=yes
  drawer.setAttribute('aria-busy',String(yes))
  if(yes)submit.textContent='Enregistrement en cours…'
  else submit.innerHTML=`Confirmer ma commande <span>— ${money(grand)}</span>`
  drawer.querySelectorAll('button,input,textarea,select').forEach(control=>control.disabled=yes)
 }
 const message='Aperçu hors ligne. Les commandes sont désactivées dans cette copie.'
 sendError.textContent=message
 submit.disabled=true
 submit.textContent='Commande désactivée hors ligne'
 form.onsubmit=e=>{e.preventDefault();sendError.textContent=message}
}
function setPhoto(index){
 if(!current)return
 const ims=current.images;slide=(index+ims.length)%ims.length
 const src=visuels[ims[slide]]
 const stage=$('.packStage')
 if(stage){
  const views=all('.enlarge img',stage)
  views.forEach((img,i)=>img.hidden=slide!==i&&!(slide===0&&i===1))
  $('.primary',stage).classList.toggle('selected',slide!==0)
  $('#photoNote').hidden=slide!==2
  if(zoom.open){
   $('img',zoom).alt=views[slide].alt
   $('.zoomNote',zoom).hidden=slide!==2
  }
 }else{
  $('.mainImage').src=src
  $('.mainImage').alt=slide===0?current.name+' sur fond blanc':slide===1?current.name+' en situation':current.name+', vue '+(slide+1)
  $('.primary .scene').hidden=slide!==0
  $('.primary').classList.toggle('selected',slide!==0)
  const control=$('.primary [data-switch]')
  control.setAttribute('aria-pressed',String(slide===1))
  $('span',control).textContent=slide===1?'Fond blanc':'En situation'
 }
 all('[data-photo]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===slide)))
 if(zoom.open){$('img',zoom).src=src;$('output',zoom).textContent=`${slide+1} / ${ims.length}`}
}
function openZoom(){
 zoom.innerHTML=`${action('close','Fermer la photo','data-exit','zclose')}${action('left','Photo précédente','data-view="-1"','zprev')}<img alt="${current.name}">${action('right','Photo suivante','data-view="1"','znext')}<output></output>`
 if($('#photoNote'))zoom.insertAdjacentHTML('beforeend',`<div class="zoomNote" hidden>${$('#photoNote').textContent}</div>`)
 zoom.showModal();setPhoto(slide)
}
function collapse(){
 $('#toggle').setAttribute('aria-expanded','false');$('#categories').hidden=true
}
function closePins(except){
 all('[data-pin]').filter(el=>el!==except).forEach(el=>{el.setAttribute('aria-expanded','false');el.nextElementSibling.hidden=true})
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closePins();collapse()}
 if(zoom.open&&['ArrowLeft','ArrowRight'].includes(e.key))setPhoto(slide+(e.key==='ArrowLeft'?-1:1))
})
document.addEventListener("click",e=>{
 let el=e.target.closest('button')
 if(!e.target.closest('.navlist'))collapse()
 closePins(el)
 if(!el)return
 let d=el.dataset
 if(el.id==='toggle'){let open=$('#categories').hidden;el.setAttribute('aria-expanded',String(open));$('#categories').hidden=!open}
 if(d.pin){let a=el.nextElementSibling;el.setAttribute('aria-expanded',String(a.hidden));a.hidden=!a.hidden}
 if(d.open)({menu:()=>pop('Menu',mobileMenu),cart:()=>cart(),search,favorites,order})[d.open]()
 if(el.hasAttribute('data-close'))drawer.close()
 if(d.step){
 let rail=$('.rail'),max=rail.scrollWidth-rail.clientWidth,dist=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 let x=rail.scrollLeft+dist*Number(d.step)
 if(rail.scrollLeft>=max-2&&d.step==='1')x=0
 if(rail.scrollLeft<2&&d.step==='-1')x=max
 rail.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 if(d.fav){
 const k=d.fav;wishes=wishes.includes(k)?wishes.filter(x=>x!==k):[k,...wishes];persist()
 $('#status').textContent=wishes.includes(k)?'Article ajouté aux favoris':'Article retiré des favoris'
 if(mode==='favorites')favorites()
 }
 if(d.qty){
 quantity=Math.max(1,quantity+Number(d.qty));$('#qty').textContent=quantity;$('[data-qty="-1"]').disabled=quantity===1
 $('#shipping').textContent=current.price*quantity>=100000?'Livraison offerte':'8,000 DT · Offerte dès 100,000 DT'
 }
 if(d.add&&valid(d.add)){
  const count=bag[d.add]||0
  const requested=el.hasAttribute('data-useqty')?quantity:1
  // Acheter maintenant conserve les quantités déjà choisies. Ajouter cumule les unités.
  bag[d.add]=el.hasAttribute('data-resume')?Math.max(count,requested):count+requested
  persist()
  cart()
 }
 if(d.buy&&valid(d.buy)){bag[d.buy]=Math.max(bag[d.buy]||0,d.buy===current?.key?quantity:1);persist();order()}
 if(d.change&&valid(d.change)&&bag[d.change]){bag[d.change]=Math.max(1,bag[d.change]+Number(d.inc));persist();cart(true);$('[data-change="'+d.change+'"][data-inc="'+d.inc+'"]')?.focus({preventScroll:true})}
 if(d.remove){delete bag[d.remove];persist();cart(true)}
 if(d.photo!==undefined)setPhoto(Number(d.photo))
 if(el.classList.contains('enlarge')){
  if(slide===0&&getComputedStyle($('.primary .scene')).opacity>0.5)setPhoto(1)
  openZoom()
 }
 if(el.hasAttribute('data-switch')){
  const pair=el.closest('.pair')
  if(pair.classList.contains('primary'))setPhoto(slide===1?0:1)
  else{
    const active=pair.classList.toggle('live')
    el.setAttribute('aria-pressed',String(active))
    if($('span',el))$('span',el).textContent=active?'Fond blanc':'En situation'
  }
 }
 if(d.view)setPhoto(slide+Number(d.view))
 if(el.hasAttribute('data-exit'))zoom.close()
 if(el.id==='clear'){try{memorise.removeItem(legacyKey)}catch{}bag={};wishes=[];persist();$('#cleared').textContent="Votre panier et vos favoris ont été effacés."}
})
if($('#sort')){
 let grid=$('#results'),orig=all('.product',grid)
 $('#sort').onchange=e=>{
 const key=itm=>catalog[itm.querySelector('[data-fav]').dataset.fav].price
 grid.replaceChildren(...orig.slice().sort((a,b)=>(key(a)-key(b))*Number(e.target.value)))
 }
}
if($('.sticky')){
 const sticky=$('.sticky'),buy=$('#inlineBuy'),floater=$('.floating')
 function placeActions(){
  const h=innerHeight
  const r=current?.key==='a' ? all('.packActions').map(el=>el.getBoundingClientRect()).find(box=>box.top<h&&box.bottom>0)||buy.getBoundingClientRect() : buy.getBoundingClientRect()
  sticky.hidden=r.top>=0&&r.bottom<=h
  let offset=sticky.hidden?16:88
  if(r.bottom>h-offset-60&&r.top<h+60)offset=Math.max(offset,h-r.top+76)
  floater.style.bottom=innerWidth<=800?'calc('+offset+'px + env(safe-area-inset-bottom))':''
 }
 placeActions()
 window.addEventListener('resize',placeActions)
 window.addEventListener('scroll',placeActions,{passive:true})
 window.addEventListener('load',placeActions)
 document.fonts.ready.then(placeActions)
}
if(current)for(const viewer of [$('.enlarge'),zoom]){
 let start=null
 viewer.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true})
 viewer.addEventListener('touchend',e=>{if(!start)return;let x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.5)setPhoto(slide+(x<0?1:-1));start=null},{passive:true})
}
if($('#message'))$('#message').onsubmit=e=>{
 e.preventDefault()
 let f=e.target,values=new FormData(f),pro=f.dataset.pro==='true'
 let text=`${pro?'je souhaite un devis pour':'je m’appelle'} ${values.get('nom').trim()}.\n${values.get('texte').trim()}`
 window.location.href=whatsapp(text)
}



// Le message reste dans la page jusqu’à l’ouverture volontaire de WhatsApp.
const avisPack = $('#avisPack')
if (avisPack) {
 avisPack.querySelector("button[type=submit]").disabled=false
 const recap = $('#avisRelire'), contact = $('#avisWhatsApp')
 avisPack.addEventListener('submit', e => {
  e.preventDefault()
  const choix = avisPack.elements.satisfaction.value
  const texte = avisPack.elements.commentaire.value.trim()
  if(!choix) return
  const message = `Bonjour KRIAAHOME, voici mon avis sur le pack Ahlan wa Sahlan.\n\nSatisfaction : ${choix}${texte ? '\n\n'+texte : ''}`
  $('#avisMessage').textContent = message
  contact.href = 'https://wa.me/21626658542?text='+encodeURIComponent(message)
  avisPack.hidden=true
  recap.hidden=false
  $('h3',recap).focus()
 })
 $('#avisModifier').addEventListener('click',()=>{
  recap.hidden=true
  contact.removeAttribute('href')
  $('#avisMessage').textContent=''
  avisPack.hidden=false
  avisPack.elements.satisfaction.focus()
 })
 $('[data-feedback]').addEventListener('click',e=>{
  e.preventDefault()
  const section=$('#avis')
  section.focus({preventScroll:true})
  section.scrollIntoView({block:'start'})
 })
}

