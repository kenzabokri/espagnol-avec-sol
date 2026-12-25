/* Culture et vie quotidienne. Un thème :
   gr = rayon (table, achats, vivre), les = leçon liée, g = explication, tb = tableaux, v = mots, d = dialogue, q = questions (formats de cours-a1.js)
   carte = [[rubrique,[[plat,français,prix]]]], rec = {t,fr,p,ing,et}
   wr = consigne écrite, rol = [nom de la scène, consigne donnée à Sol]
   L'id et l'ordre des mots servent de clé à la progression : ajouter à la fin, ne pas réordonner. */
window.THEMES=[
{id:"platos",gr:"table",lv:"A1",les:"3.2",t:"Les plats typiques",es:"Platos típicos",
g:`L'Espagne n'a pas une cuisine, mais des cuisines : chaque région a ses plats.
## À goûter en Espagne
- **La paella** vient de Valence. La vraie se fait avec du riz, du poulet, du lapin et des haricots, pas toujours avec des fruits de mer. On la mange à midi, rarement le soir.
- **La tortilla de patatas** : omelette épaisse aux pommes de terre. Grand débat national : **¿con cebolla o sin cebolla?**
- **El gazpacho** : soupe froide de tomates, parfaite en été en Andalousie.
- **Las tapas** : petites portions à partager.
## En Amérique latine
- **Los tacos** (Mexique), **las empanadas** (Argentine, Chili), **las arepas** (Venezuela, Colombie), **el ceviche** (Pérou).
- Attention : au Mexique, **una tortilla** est une galette de maïs, pas une omelette !
## Bon à savoir
Le porc est très présent : **jamón**, **chorizo**, **morcilla**. Si tu n'en manges pas, demande : **¿Lleva cerdo?**`,
tb:[[["Plat","Ce que c'est","Origine"],["la paella","riz au safran","Valence"],["el gazpacho","soupe froide de tomates","Andalousie"],["el pulpo a la gallega","poulpe au paprika","Galice"],["la fabada","haricots et porc","Asturies"],["los tacos","galettes garnies","Mexique"],["las arepas","pains de maïs","Venezuela, Colombie"]]],
k:"« Tapa » veut dire couvercle : on raconte qu'on posait une tranche de pain sur le verre pour le protéger des mouches.",
v:`el plato típico|le plat typique|La paella es un plato típico.
la paella|la paella|La paella lleva arroz.
el gazpacho|la soupe froide de tomates|El gazpacho es frío.
las tapas|les petites portions|Comemos tapas con amigos.
la empanada|le chausson farci|Una empanada de carne.
el taco|le taco|Quiero dos tacos de pollo.
la arepa|la galette de maïs|La arepa es de maíz.
el cerdo|le porc|No como cerdo.
el cordero|l'agneau|El cordero está rico.
la ternera|le bœuf, le veau|Ternera con patatas.
los mariscos|les fruits de mer|Soy alérgica a los mariscos.
el pulpo|le poulpe|El pulpo es de Galicia.
la región|la région|Cada región tiene su plato.
sabroso|savoureux|El plato es muy sabroso.`,
d:`Ana: ¿Qué plato típico quieres probar?|Quel plat typique veux-tu goûter ?
Yasmine: La paella. ¿Lleva cerdo?|La paella. Il y a du porc dedans ?
Ana: No, esta lleva pollo y verduras.|Non, celle-ci a du poulet et des légumes.
Yasmine: ¡Perfecto! ¿Y el gazpacho?|Parfait ! Et le gazpacho ?
Ana: Es una sopa fría de tomate. En verano es genial.|C'est une soupe froide de tomate. En été c'est génial.
Yasmine: ¿Una sopa fría? ¡Qué curioso!|Une soupe froide ? Comme c'est curieux !
Ana: Pruébalo. Está muy sabroso.|Goûte. C'est très savoureux.`,
q:[["m","Le gazpacho est…","une soupe froide",["un dessert","un poisson","une omelette"],"Tomates, concombre, poivron, ail, huile, vinaigre."],
["m","Au Mexique, « una tortilla » est…","une galette de maïs",["une omelette","une soupe","une glace"],"En Espagne, c'est l'omelette aux pommes de terre."],
["m","Pour savoir s'il y a du porc :","¿Lleva cerdo?",["¿Es cerca?","¿Dónde está el cerdo?","¿Cuánto cuesta?"],"llevar = contenir."],
["f","La paella es de ___. (riz)",["arroz","el arroz"],"","el arroz = le riz."],
["m","D'où viennent les arepas ?","du Venezuela et de Colombie",["de Galice","du Mexique","d'Andalousie"],"Ce sont des pains de maïs."],
["o","Cada región tiene su plato típico","Chaque région a son plat typique"]],
wr:"Présente un plat tunisien à une amie espagnole : ce qu'il contient, quand on le mange, pourquoi tu l'aimes (6 phrases).",
rol:["Présenter un plat","On joue une scène : tu es une amie espagnole curieuse et je te présente un plat de mon pays. Pose-moi des questions sur les ingrédients et le goût, une par une. Commence."]},

{id:"ingredientes",gr:"table",lv:"A1",les:"3.2",t:"Les ingrédients",es:"Los ingredientes",
g:`Pour lire une recette, un menu ou une étiquette, il te faut les noms des ingrédients.
## Les bases de la cuisine espagnole
**el aceite de oliva** (huile d'olive), **el ajo** (ail), **la cebolla** (oignon), **el tomate**, **el pimiento** (poivron). Beaucoup viennent de l'arabe : **aceite** (الزيت), **azúcar** (السكر), **arroz** (الأرز), **aceituna** (الزيتونة), **azafrán** (الزعفران).
## Les épices et les herbes
**el pimentón** (paprika), **el comino** (cumin), **el azafrán** (safran), **el perejil** (persil).
## Dire la quantité
- **un poco de sal** : un peu de sel
- **una cucharada de aceite** : une cuillère à soupe d'huile
- **una pizca de azafrán** : une pincée de safran
- **medio kilo de tomates** : un demi-kilo, sans « un » devant **medio** !
## Lire une étiquette
**Contiene gluten** (contient du gluten), **puede contener trazas de…** (peut contenir des traces de…), **sin lactosa** (sans lactose), **caduca el…** (à consommer avant le…).`,
tb:[[["Légumes","Protéines","Pour le goût"],["la zanahoria","los garbanzos","la sal"],["el pepino","las lentejas","la pimienta"],["la berenjena","el atún","el vinagre"],["el calabacín","el queso","el limón"]]],
k:"Les mots en al- et a- viennent souvent de l'arabe : aceite, aceituna, azúcar, arroz, albahaca, alcachofa. Si tu parles arabe, tu les reconnais à l'oreille.",
v:`el ingrediente|l'ingrédient|¿Qué ingredientes lleva?
el tomate|la tomate|Dos tomates maduros.
la cebolla|l'oignon|La cebolla hace llorar.
el ajo|l'ail|Un diente de ajo.
el pimiento|le poivron|Un pimiento rojo.
el pepino|le concombre|El pepino es fresco.
la zanahoria|la carotte|Una zanahoria rallada.
la berenjena|l'aubergine|Me gusta la berenjena frita.
los garbanzos|les pois chiches|Garbanzos con espinacas.
las lentejas|les lentilles|Hoy comemos lentejas.
la sal|le sel|Un poco de sal.
la pimienta|le poivre|Sin pimienta, por favor.
el aceite de oliva|l'huile d'olive|El aceite de oliva es sano.
la aceituna|l'olive|Aceitunas verdes o negras.
el azafrán|le safran|El azafrán es caro.
la harina|la farine|Medio kilo de harina.`,
d:`Yasmine: ¿Qué ingredientes necesitamos?|De quels ingrédients avons-nous besoin ?
Ana: Medio kilo de tomates, un pepino y un pimiento.|Un demi-kilo de tomates, un concombre et un poivron.
Yasmine: Tenemos ajo y aceite de oliva.|Nous avons de l'ail et de l'huile d'olive.
Ana: Genial. ¿Hay sal y vinagre?|Super. Il y a du sel et du vinaigre ?
Yasmine: Hay sal, pero no hay vinagre.|Il y a du sel, mais pas de vinaigre.
Ana: Entonces compro vinagre y un poco de pan.|Alors j'achète du vinaigre et un peu de pain.`,
q:[["m","« el ajo » :","l'ail",["l'oignon","l'huile","l'olive"],"Un diente de ajo : une gousse d'ail."],
["m","« Un demi-kilo de tomates » :","medio kilo de tomates",["un medio kilo de tomates","medio de tomates","mitad kilo tomates"],"Pas de « un » devant medio."],
["f","Una ___ de azafrán. (pincée)","pizca","","una pizca = une pincée."],
["m","« Sin lactosa » veut dire…","sans lactose",["avec du lactose","peu de lactose","au lait frais"],"sin = sans."],
["m","Quel mot vient de l'arabe الزيتونة ?","aceituna",["pepino","pimiento","tomate"],"aceituna = olive."],
["o","No hay vinagre pero hay sal","Il n'y a pas de vinaigre mais il y a du sel"]],
wr:"Ouvre ton frigo et écris ce qu'il y a dedans, avec les quantités (8 ingrédients).",
rol:["Faire la liste des courses","On joue une scène : nous préparons un dîner ensemble et nous faisons la liste des ingrédients en espagnol. Demande-moi ce qu'il y a chez moi et ce qui manque. Commence."]},

{id:"receta",gr:"table",lv:"A2",les:"11.3",t:"Cuisiner une recette",es:"¡A cocinar!",
g:`Une recette espagnole s'écrit de trois façons. Tu les rencontreras toutes :
- à l'infinitif : **cortar los tomates** ;
- à l'impératif : **corta los tomates** (tu), **corte los tomates** (vous) ;
- avec « se » : **se cortan los tomates**.
## Les gestes
**pelar** (éplucher), **cortar** (couper), **picar** (hacher), **mezclar** (mélanger), **batir** (battre), **triturar** (mixer), **freír** (frire), **hornear** (cuire au four), **asar** (rôtir), **enfriar** (refroidir).
## L'ordre des étapes
**primero** (d'abord), **después** (ensuite), **mientras tanto** (pendant ce temps), **por último** (pour finir).
## Au goût
**Está soso** : c'est fade. **Está salado** : c'est trop salé. **Está en su punto** : c'est parfait.`,
rec:{t:"Gazpacho andaluz",fr:"Soupe froide de tomates",p:"4 personas · 15 minutos, sin fuego",
ing:["1 kilo de tomates maduros|1 kilo de tomates mûres","medio pepino|un demi-concombre","1 pimiento verde|1 poivron vert","1 diente de ajo|1 gousse d'ail","50 mililitros de aceite de oliva|5 cl d'huile d'olive","2 cucharadas de vinagre|2 cuillères à soupe de vinaigre","sal y agua fría|sel et eau froide"],
et:["Lava y corta los tomates.|Lave et coupe les tomates.","Pela el pepino y el ajo.|Épluche le concombre et l'ail.","Pon todo en la batidora con la sal y el vinagre.|Mets tout dans le mixeur avec le sel et le vinaigre.","Tritura dos minutos.|Mixe deux minutes.","Añade el aceite poco a poco.|Ajoute l'huile petit à petit.","Prueba y corrige de sal.|Goûte et rectifie le sel.","Déjalo dos horas en la nevera y sírvelo muy frío.|Laisse-le deux heures au frigo et sers-le très froid."]},
k:"« Estar en su punto » se dit d'un plat parfaitement cuit et assaisonné. C'est un très beau compliment à faire à qui cuisine.",
v:`picar|hacher|Pica la cebolla.
triturar|mixer|Tritura los tomates.
hornear|cuire au four|Hornea el pan una hora.
asar|rôtir, griller|Asamos el pescado.
enfriar|refroidir|Deja enfriar la sopa.
la batidora|le mixeur|Usa la batidora.
la cucharada|la cuillerée à soupe|Una cucharada de aceite.
la pizca|la pincée|Una pizca de sal.
maduro|mûr|Un tomate maduro.
crudo|cru|El pescado está crudo.
soso|fade|El arroz está soso.
en su punto|parfaitement cuit|La carne está en su punto.
poco a poco|petit à petit|Añade la harina poco a poco.
por último|pour finir|Por último, sirve el plato.`,
d:`Ana: Primero, lava los tomates. Yo pelo el pepino.|D'abord, lave les tomates. Moi, j'épluche le concombre.
Yasmine: Ya está. ¿Corto el pimiento?|C'est fait. Je coupe le poivron ?
Ana: Sí, y ponlo todo en la batidora.|Oui, et mets tout dans le mixeur.
Yasmine: ¿Cuánta sal echo?|Je mets combien de sel ?
Ana: Una pizca. Después lo pruebas.|Une pincée. Ensuite tu goûtes.
Yasmine: Mmm, está un poco soso.|Mmm, c'est un peu fade.
Ana: Pues añade sal y vinagre, poco a poco.|Alors ajoute du sel et du vinaigre, petit à petit.
Yasmine: ¡Ahora está en su punto!|Maintenant c'est parfait !`,
q:[["m","« Pela el pepino » :","Épluche le concombre",["Lave le concombre","Coupe le concombre","Goûte le concombre"],"pelar = éplucher."],
["m","Le plat manque de sel. Il est…","soso",["salado","crudo","maduro"],"soso = fade."],
["f","Añade el aceite poco a ___.","poco","","poco a poco = petit à petit."],
["m","Dans une recette, « por último » annonce…","la dernière étape",["la première étape","un ingrédient","le temps de cuisson"],"primero, después, por último."],
["m","Le gazpacho se cuisine…","sans feu",["au four","à la poêle","à la vapeur"],"Tout est cru, puis mixé."],
["o","Déjalo dos horas en la nevera","Laisse-le deux heures au frigo"]],
wr:"Écris la recette d'un plat que tu sais faire : ingrédients avec quantités, puis 7 étapes à l'impératif.",
rol:["Cuisiner pas à pas","On joue une scène : tu es cheffe et tu me guides en espagnol pour préparer une tortilla de patatas, une étape à la fois. Attends ma réponse avant chaque étape suivante. Commence."]},

{id:"restaurante",gr:"table",lv:"A1",les:"5.4",t:"Au restaurant : lire et commander",es:"En el restaurante",
g:`## Arriver
- **Una mesa para dos, por favor.** : une table pour deux.
- **Tengo una reserva a nombre de…** : j'ai une réservation au nom de…
- **¿Dentro o en la terraza?** : à l'intérieur ou en terrasse ?
## Le menú del día, la bonne affaire
Le midi en semaine, beaucoup de restaurants proposent **el menú del día** : une entrée, un plat, un dessert ou un café, pain et boisson souvent compris, à prix fixe. **La carta**, elle, est la liste complète des plats. Attention : **el menú** n'est donc pas « la carte » !
## Questions utiles
- **¿Qué me recomienda?** : que me conseillez-vous ?
- **¿Qué lleva…?** : qu'y a-t-il dans… ?
- **¿Es picante?** : c'est piquant ? **¿Se puede hacer sin…?** : on peut le faire sans… ?
- **La carne, ¿cómo la quiere?** : la viande, quelle cuisson ? **Poco hecha** (saignante), **al punto** (à point), **muy hecha** (bien cuite).
## Pendant le repas
**¿Me trae más pan?** (vous m'apportez du pain ?), **Falta un tenedor** (il manque une fourchette), **Está todo muy rico** (tout est très bon).`,
carte:[["Primeros",[["Gazpacho","soupe froide de tomates","5,50 €"],["Ensalada mixta","salade composée","6,00 €"],["Lentejas estofadas","lentilles mijotées","6,50 €"]]],["Segundos",[["Merluza a la plancha","merlu grillé","12,00 €"],["Pollo asado con patatas","poulet rôti, pommes de terre","10,50 €"],["Berenjenas rellenas (V)","aubergines farcies, végétarien","9,50 €"]]],["Postres",[["Flan casero","flan maison","3,50 €"],["Arroz con leche","riz au lait","3,50 €"],["Fruta del tiempo","fruit de saison","3,00 €"]]],["Menú del día",[["Primero, segundo, postre, pan y bebida","de lunes a viernes, solo al mediodía","14,00 €"]]]],
k:"« Casero » (fait maison), « a la plancha » (grillé) et « del tiempo » (de saison) : trois mots qui aident à bien choisir sur une carte.",
v:`la reserva|la réservation|Tengo una reserva.
la terraza|la terrasse|Una mesa en la terraza.
el menú del día|le menu du jour|El menú del día cuesta catorce euros.
el segundo plato|le plat principal|De segundo, pescado.
la bebida|la boisson|La bebida está incluida.
recomendar un plato|conseiller un plat|¿Qué me recomienda?
a la plancha|grillé|Pescado a la plancha.
asado|rôti|Pollo asado.
relleno|farci|Pimientos rellenos.
casero|fait maison|El flan es casero.
poco hecho|saignant|La carne, poco hecha.
muy hecho|bien cuit|La quiero muy hecha.
vegetariano|végétarien|¿Hay un plato vegetariano?
incluido|compris, inclus|El pan está incluido.
la merluza|le merlu|Merluza con limón.
el flan|le flan|De postre, flan.`,
d:`Yasmine: Buenas tardes, una mesa para dos, por favor.|Bonjour, une table pour deux, s'il vous plaît.
Camarero: ¿Dentro o en la terraza?|À l'intérieur ou en terrasse ?
Yasmine: En la terraza. ¿Qué nos recomienda?|En terrasse. Que nous conseillez-vous ?
Camarero: La merluza está muy fresca hoy.|Le merlu est très frais aujourd'hui.
Omar: ¿Qué llevan las berenjenas rellenas?|Qu'y a-t-il dans les aubergines farcies ?
Camarero: Verduras y queso. Son vegetarianas.|Des légumes et du fromage. Elles sont végétariennes.
Omar: Pues para mí, las berenjenas.|Alors pour moi, les aubergines.
Yasmine: Y para mí, la merluza a la plancha. Sin sal, por favor.|Et pour moi, le merlu grillé. Sans sel, s'il vous plaît.
Camarero: Muy bien. ¿Y para beber?|Très bien. Et comme boisson ?`,
q:[["m","« El menú del día » est…","une formule à prix fixe",["la carte complète","le plat le plus cher","le petit-déjeuner"],"La liste complète s'appelle la carta."],
["m","Sur la carte au-dessus, quel plat est végétarien ?","Berenjenas rellenas",["Merluza a la plancha","Pollo asado con patatas"],"(V) = vegetariano."],
["m","Tu veux ta viande bien cuite :","muy hecha",["poco hecha","al punto","cruda"],"hecho = fait, cuit."],
["f","Una ___ para dos, por favor.","mesa","","una mesa = une table."],
["m","« Flan casero » :","flan maison",["flan au chocolat","flan industriel","flan chaud"],"casa → casero."],
["o","Tengo una reserva a nombre de Yasmine","J'ai une réservation au nom de Yasmine"]],
wr:"Imagine ton restaurant : écris sa carte avec 3 entrées, 3 plats, 2 desserts, et une phrase de description pour chaque plat.",
rol:["Dîner au restaurant","On joue une scène : je suis cliente et tu es le serveur d'un restaurant de Séville. Accueille-moi, propose le menu du jour, réponds à mes questions sur les plats. Un seul échange à la fois. Commence."]},

{id:"cafe",gr:"table",lv:"A1",les:"5.4",t:"Au café et au petit-déjeuner",es:"Un café, por favor",
g:`## Quel café veux-tu ?
- **un café solo** : un expresso
- **un cortado** : un expresso avec un peu de lait
- **un café con leche** : moitié café, moitié lait
- **un café con hielo** : avec des glaçons, versé dans un deuxième verre
- **un descafeinado** : un décaféiné
## Le petit-déjeuner espagnol
On mange souvent dehors : **una tostada con tomate y aceite** (pain grillé, tomate râpée, huile d'olive) ou **un cruasán**. Le week-end : **churros con chocolate**.
## Les heures du ventre
Vers 11 h, **el almuerzo** ou **el café de media mañana**. Vers 18 h, **la merienda**, le goûter.
## Commander au comptoir
- **¿Me pones un cortado?** : tu me mets un café noisette ? Au bar, le tutoiement est courant.
- **Para llevar** : à emporter. **Para tomar aquí** : sur place.
- **¿Tenéis wifi?** : vous avez le wifi ? **¿El baño, por favor?** : les toilettes, s'il vous plaît ?`,
tb:[[["En Espagne","Ailleurs","Français"],["el zumo","el jugo","le jus"],["el café con leche","el café con leche","le café au lait"],["la tostada","la tostada, el pan tostado","le pain grillé"],["la caña","la cerveza","la bière pression"]]],
k:"« ¿Me pones…? » (mot à mot « tu me mets ? ») est la formule naturelle dans un bar espagnol. « Quiero… » se comprend, mais sonne plus sec.",
v:`el café solo|l'expresso|Un café solo, por favor.
el cortado|le café noisette|¿Me pones un cortado?
el café con leche|le café au lait|Desayuno un café con leche.
el hielo (cubitos)|les glaçons|Un té con hielo.
la tostada|la tartine grillée|Una tostada con tomate.
el cruasán|le croissant|Un cruasán y un zumo.
los churros|les beignets longs|Churros con chocolate.
el chocolate|le chocolat|Un chocolate caliente.
el bocadillo|le sandwich (baguette)|Un bocadillo de queso.
la barra|le comptoir|Desayunamos en la barra.
para llevar|à emporter|Un café para llevar.
para tomar aquí|sur place|¿Para tomar aquí?
el azúcar moreno|le sucre roux|Con azúcar moreno.
la leche de avena|le lait d'avoine|¿Tenéis leche de avena?`,
d:`Camarera: ¡Hola! ¿Qué te pongo?|Salut ! Qu'est-ce que je te sers ?
Yasmine: ¿Me pones un café con leche, por favor?|Tu me mets un café au lait, s'il te plaît ?
Camarera: Claro. ¿Algo para comer?|Bien sûr. Quelque chose à manger ?
Yasmine: Una tostada con tomate y aceite.|Une tartine à la tomate et à l'huile.
Camarera: ¿Para tomar aquí o para llevar?|Sur place ou à emporter ?
Yasmine: Para tomar aquí. ¿Tenéis wifi?|Sur place. Vous avez le wifi ?
Camarera: Sí, la clave está en el tique.|Oui, le mot de passe est sur le ticket.`,
q:[["m","Un expresso avec un peu de lait :","un cortado",["un café solo","un descafeinado","un zumo"],"cortar = couper : le café est « coupé » au lait."],
["m","« Para llevar » :","à emporter",["sur place","pour deux","sans sucre"],"llevar = emporter."],
["f","¿Me ___ un cortado? (poner, tú)","pones","","La formule naturelle au bar."],
["m","« La merienda » se prend…","vers 18 h",["à 8 h","à midi","à minuit"],"C'est le goûter."],
["m","Que met-on sur la tostada classique ?","de la tomate et de l'huile d'olive",["du beurre et du sel","du miel et du fromage","du chocolat et du lait"],"Una tostada con tomate y aceite."],
["o","Un café con leche para tomar aquí","Un café au lait à boire sur place"]],
wr:"Décris ton petit-déjeuner idéal en Espagne : où, avec qui, ce que tu commandes (6 phrases).",
rol:["Au comptoir","On joue une scène : je suis au comptoir d'un bar à Madrid le matin et tu es la serveuse, rapide et sympathique. Commence."]},

{id:"pagar",gr:"table",lv:"A2",les:"14.3",t:"Payer, laisser un pourboire, réclamer",es:"La cuenta y las quejas",
g:`## Demander l'addition
- **¿Nos cobra, por favor?** ou **La cuenta, cuando pueda** : l'addition, quand vous pouvez.
- **¿Se puede pagar con tarjeta?** : on peut payer par carte ?
- **Pagamos a medias** : on partage en deux. **Cada uno paga lo suyo** : chacun paie sa part.
- **Invito yo** : c'est moi qui invite !
## Le pourboire
**La propina** n'est pas obligatoire en Espagne : on arrondit ou on laisse une ou deux pièces si on est content. Au Mexique, on attend plutôt 10 à 15 %.
## Signaler un problème, poliment
- **Perdone, creo que hay un error** : excusez-moi, je crois qu'il y a une erreur.
- **Esto no es lo que he pedido** : ce n'est pas ce que j'ai commandé.
- **La sopa está fría** : la soupe est froide. **¿Me la puede calentar?** : vous pouvez me la réchauffer ?
- **Nos han cobrado dos cafés de más** : on nous a compté deux cafés en trop.
## Si ça ne s'arrange pas
Tout commerce doit avoir **una hoja de reclamaciones**, un formulaire officiel de réclamation. La demander suffit souvent à débloquer la situation.`,
k:"« Perdone » + « creo que… » : commence toujours comme ça. En espagnol comme en français, « je crois que » adoucit la critique.",
v:`cobrar|encaisser|¿Nos cobra, por favor?
la propina|le pourboire|Dejo una propina.
la moneda|la pièce, la monnaie|Una moneda de dos euros.
el billete de banco|le billet de banque|Un billete de veinte euros.
el cambio (dinero)|la monnaie rendue|Aquí tiene el cambio.
a medias|moitié-moitié|Pagamos a medias.
invitar|inviter, offrir|Hoy invito yo.
de más|en trop|Hay un café de más.
de menos|en moins|Hay un plato de menos.
quemado|brûlé|El pan está quemado.
la mosca|la mouche|Hay una mosca en la sopa.
el error de la cuenta|l'erreur dans l'addition|Es un error de la cuenta.
amablemente|aimablement|Lo explico amablemente.
quedarse con|garder|Quédese con el cambio.`,
d:`Omar: Perdone, ¿nos cobra, por favor?|Excusez-moi, vous nous encaissez, s'il vous plaît ?
Camarera: Aquí tienen. Son treinta y ocho euros.|Voici. Ça fait trente-huit euros.
Yasmine: Perdone, creo que hay un error.|Pardon, je crois qu'il y a une erreur.
Camarera: ¿Sí? Dígame.|Ah oui ? Dites-moi.
Yasmine: Nos ha cobrado tres postres, pero hemos pedido dos.|Vous nous avez compté trois desserts, mais nous en avons commandé deux.
Camarera: Tiene razón, lo siento mucho. Son treinta y cuatro.|Vous avez raison, je suis désolée. Ça fait trente-quatre.
Omar: No pasa nada. Hoy invito yo.|Ce n'est rien. Aujourd'hui c'est moi qui invite.
Yasmine: ¡Gracias! Yo dejo la propina.|Merci ! Moi, je laisse le pourboire.`,
q:[["m","En Espagne, le pourboire est…","libre, on arrondit",["obligatoire à 20 %","interdit","inclus dans le menu"],"Au Mexique, on attend 10 à 15 %."],
["m","« Invito yo » :","c'est moi qui paie",["je suis invitée","on partage","je réserve"],"invitar = inviter, offrir."],
["f","Perdone, creo que hay un ___. (erreur)","error","","un error = une erreur."],
["m","« Pagamos a medias » :","on paie moitié-moitié",["on paie à midi","on paie en espèces","on paie demain"],"medio = demi."],
["m","Pour une réclamation officielle, tu demandes…","la hoja de reclamaciones",["la carta","el cambio","la propina"],"Elle est obligatoire dans les commerces."],
["o","Esto no es lo que he pedido","Ce n'est pas ce que j'ai commandé"]],
wr:"Tu as mal mangé dans un restaurant. Écris un avis poli en ligne : ce qui était bien, ce qui n'allait pas, ce que tu proposes (80 mots).",
rol:["Une erreur dans l'addition","On joue une scène : je suis cliente et tu es le serveur. Tu m'apportes l'addition avec une erreur, je dois la signaler poliment. Commence en donnant l'addition détaillée."]},

{id:"mercado",gr:"achats",lv:"A1",les:"5.2",t:"Au marché et au supermarché",es:"En el mercado",
g:`Presque chaque ville a son marché couvert : **el mercado de abastos**. On y va surtout le matin.
## Prendre son tour
En arrivant, demande **¿Quién es el último?** (qui est le dernier ?). La personne lève la main : tu passes après elle.
## Demander
- **¿A cuánto están las fresas?** : à combien sont les fraises ? Avec les prix qui changent, on utilise **estar a**.
- **Póngame un kilo de naranjas** : mettez-moi un kilo d'oranges.
- **¿Algo más?** : autre chose ? **Nada más, gracias** : c'est tout, merci.
- **¿Cuánto es todo?** : ça fait combien en tout ?
## Les quantités
**un kilo**, **medio kilo**, **cuarto de kilo** (250 g), **cien gramos**, **una docena de huevos** (une douzaine d'œufs), **una lata** (une boîte de conserve), **un paquete**, **una barra de pan** (une baguette).
## Au supermarché
**el pasillo** (le rayon), **el carrito** (le chariot), **la oferta** (la promotion), **la caja** (la caisse). Le sac plastique est payant.`,
tb:[[["Fruits","Légumes","Au rayon frais"],["la manzana","la lechuga","los huevos"],["la uva","las espinacas","el yogur"],["el melón","el calabacín","el queso"],["la sandía","las judías verdes","el pescado"]]],
k:"« Está a » pour un prix du jour (Hoy las fresas están a dos euros), « cuesta » pour un prix fixe (El libro cuesta diez euros).",
v:`el último|le dernier|¿Quién es el último?
el kilo|le kilo|Un kilo de patatas.
el gramo|le gramme|Cien gramos de queso.
la docena|la douzaine|Una docena de huevos.
la lata|la boîte de conserve|Una lata de atún.
la manzana|la pomme|Manzanas rojas o verdes.
la uva|le raisin|La uva es dulce.
la sandía|la pastèque|La sandía es grande.
el limón|le citron|Dos limones, por favor.
la lechuga|la laitue|Una lechuga fresca.
fresco|frais|El pescado es fresco.
la oferta (precio)|la promotion|Hoy hay una oferta.
el carrito|le chariot|El carrito está lleno.
la caja|la caisse|La caja está allí.
el puesto (mercado)|l'étal|Es mi puesto favorito.
el frutero|le marchand de fruits|El frutero es amable.`,
d:`Yasmine: Buenos días, ¿quién es el último?|Bonjour, qui est le dernier ?
Señora: Soy yo, hija.|C'est moi, ma fille.
Frutero: ¿Qué le pongo?|Qu'est-ce que je vous mets ?
Yasmine: ¿A cuánto están las fresas?|À combien sont les fraises ?
Frutero: A tres euros el kilo. Están muy dulces.|À trois euros le kilo. Elles sont très sucrées.
Yasmine: Póngame medio kilo. Y dos limones.|Mettez-m'en un demi-kilo. Et deux citrons.
Frutero: ¿Algo más?|Autre chose ?
Yasmine: Nada más, gracias. ¿Cuánto es todo?|C'est tout, merci. Ça fait combien ?
Frutero: Dos euros con diez.|Deux euros dix.`,
q:[["m","En arrivant devant l'étal, tu demandes…","¿Quién es el último?",["¿Dónde está el último?","¿Qué hora es?","¿Es la caja?"],"Pour savoir après qui passer."],
["f","¿A cuánto ___ las fresas?","están","estar","Prix du jour : estar a."],
["m","« Una docena de huevos » :","douze œufs",["dix œufs","deux œufs","vingt œufs"],"docena = douzaine."],
["m","« Cuarto de kilo » :","250 grammes",["400 grammes","4 kilos","100 grammes"],"Un quart de kilo."],
["m","Le vendeur dit « ¿Algo más? ». Il demande si…","tu veux autre chose",["c'est trop cher","tu as de la monnaie","tu paies par carte"],"Nada más, gracias = c'est tout."],
["o","Póngame medio kilo de fresas por favor","Mettez-moi un demi-kilo de fraises s'il vous plaît"]],
wr:"Écris ta liste de courses pour un dîner à quatre (10 produits avec quantités), puis deux phrases sur ton marché préféré.",
rol:["Acheter au marché","On joue une scène : tu es marchande de fruits et légumes au marché et je fais mes courses. Annonce tes prix du jour quand je demande. Commence."]},

{id:"ropa",gr:"achats",lv:"A2",les:"5.2",t:"Dans une boutique de vêtements",es:"De tiendas",
g:`## Le vendeur t'aborde
**¿Le puedo ayudar?** ou **¿Buscas algo?** Tu peux répondre **Solo estoy mirando, gracias** : je regarde seulement.
## Chercher
- **Busco un vestido para una boda** : je cherche une robe pour un mariage.
- **¿Lo tiene en otro color?** : vous l'avez dans une autre couleur ?
- **¿Tiene una talla menos / más?** : une taille en dessous / au-dessus ?
- **¿Qué número calza?** : quelle est votre pointure ?
## Devant le miroir
- **Me queda bien** : ça me va bien. **Me queda grande / pequeño** : c'est trop grand / petit.
- **Te sienta genial** : ça te va super bien !
## Échanger ou rendre
- **Quería cambiar esto** : je voudrais échanger ceci.
- **¿Puedo devolverlo?** : je peux le rendre ? **¿Tiene el tique?** : vous avez le ticket ?
- À savoir : en Espagne, une boutique n'est pas obligée de reprendre un article sans défaut ; cela dépend de sa politique. Demande avant : **¿Se puede devolver?** Pour un achat en ligne, tu as 14 jours.
## Les soldes
**las rebajas** : surtout en janvier et en été. **Un 30 % de descuento** : 30 % de réduction.`,
tb:[[["Taille","Espagnol","Matière"],["S","la pequeña","la lana (laine)"],["M","la mediana","la seda (soie)"],["L","la grande","el lino (lin)"]]],
k:"« Me queda » se construit comme « me gusta » : le vêtement est sujet. Me queda bien el vestido, me quedan bien los zapatos.",
v:`quedar bien|aller bien (vêtement)|Este color te queda bien.
sentar bien|aller bien, faire du bien|Te sienta genial.
la pequeña|la taille S|¿Tiene la pequeña?
la mediana|la taille M|Uso la mediana.
el número (zapatos)|la pointure|¿Qué número calza?
calzar|chausser|Calzo un treinta y ocho.
los tacones|les talons|Unos zapatos de tacón.
la lana|la laine|Un jersey de lana.
la seda|la soie|Una blusa de seda.
la blusa|le chemisier|La blusa es elegante.
la manga|la manche|De manga corta.
el tique|le ticket de caisse|Guarde el tique.
la marca|la marque|Es una marca española.
estar de moda|être à la mode|El verde está de moda.
el escaparate|la vitrine|El vestido del escaparate.
elegante|élégant|Estás muy elegante.`,
d:`Dependienta: Hola, ¿te puedo ayudar?|Bonjour, je peux t'aider ?
Yasmine: Busco un vestido para una boda.|Je cherche une robe pour un mariage.
Dependienta: Este verde está muy de moda.|Cette verte est très à la mode.
Yasmine: Me encanta. ¿Puedo probármelo?|Je l'adore. Je peux l'essayer ?
Dependienta: Claro, los probadores están al fondo.|Bien sûr, les cabines sont au fond.
Yasmine: Me queda un poco grande. ¿Tiene una talla menos?|Il est un peu grand. Vous avez une taille en dessous ?
Dependienta: Sí, aquí está la pequeña. ¡Te sienta genial!|Oui, voici la S. Il te va super bien !
Yasmine: Me lo llevo. ¿Se puede devolver?|Je le prends. On peut le rendre ?
Dependienta: Sí, en quince días y con el tique.|Oui, sous quinze jours et avec le ticket.`,
q:[["m","Tu veux juste regarder :","Solo estoy mirando, gracias",["Me lo llevo","¿Cuánto cuesta?","Quería cambiar esto"],"solo = seulement."],
["f","Los zapatos me ___ grandes. (quedar)","quedan","","Pluriel : los zapatos… quedan."],
["m","« ¿Qué número calza? » parle de…","ta pointure",["ton téléphone","ton âge","ta taille de robe"],"calzar = chausser."],
["m","En boutique, sans défaut, le remboursement est…","selon la politique du magasin",["obligatoire pendant un an","toujours interdit","payant par la loi"],"Les 14 jours légaux concernent surtout les achats à distance."],
["m","« Las rebajas » :","les soldes",["les tailles","les ceintures","les cabines"],"rebajar = baisser."],
["o","¿Lo tiene en otro color?","Vous l'avez dans une autre couleur ?"]],
wr:"Tu as acheté un pull en ligne, il est trop petit. Écris un message au magasin pour l'échanger (80 mots).",
rol:["Acheter une tenue","On joue une scène : tu es vendeuse dans une boutique à Barcelone et je cherche une tenue pour une fête. Propose des tailles, des couleurs, donne ton avis. Commence."]},

{id:"comercios",gr:"achats",lv:"A2",les:"5.3",t:"Boulangerie, pharmacie, petits commerces",es:"Las tiendas del barrio",
g:`En espagnol, le nom du magasin se devine : on ajoute souvent **-ería**. **pan → panadería**, **carne → carnicería**, **fruta → frutería**, **libro → librería**.
## À la boulangerie
**Una barra de pan, por favor** : une baguette. **Pan integral** : pain complet. **¿Me la corta?** : vous me la coupez ? Pour les gâteaux, va à **la pastelería**.
## À la pharmacie
Une croix verte allumée signale **la farmacia**. La nuit, cherche **la farmacia de guardia**.
- **¿Tiene algo para el dolor de cabeza?** : quelque chose contre le mal de tête ?
- **¿Necesito receta?** : il me faut une ordonnance ?
- **Una pastilla cada ocho horas** : un comprimé toutes les huit heures.
## Au kiosque, à la poste, au bureau de tabac
- **el quiosco** : journaux, bonbons, magazines.
- **Correos** : la poste. **Quería enviar un paquete a Túnez.**
- **el estanco** : tabac, timbres, et cartes de transport.
## Les horaires
Les petits magasins ferment souvent entre 14 h et 17 h, et le dimanche. **¿A qué hora abren?** : vous ouvrez à quelle heure ?`,
tb:[[["Le magasin","On y achète"],["la panadería","el pan"],["la carnicería","la carne"],["la pescadería","el pescado"],["la peluquería","un corte de pelo"],["la ferretería","un tornillo"]]],
k:"« La receta » a deux sens : la recette de cuisine et l'ordonnance du médecin. Le contexte suffit !",
v:`la panadería|la boulangerie|La panadería abre a las siete.
la pastelería|la pâtisserie|Una tarta de la pastelería.
la carnicería|la boucherie|La carnicería está cerrada.
la pescadería|la poissonnerie|Voy a la pescadería.
la librería|la librairie|Una librería pequeña.
la peluquería|le salon de coiffure|Tengo cita en la peluquería.
el quiosco|le kiosque|El quiosco de la plaza.
Correos|la poste|Voy a Correos.
el estanco|le bureau de tabac|Hay sellos en el estanco.
la barra de pan|la baguette|Una barra de pan, por favor.
integral|complet (pain, riz)|Pan integral.
el dolor|la douleur|¿Tiene algo para el dolor?
la alergia|l'allergie|Tengo alergia al polen.
la tirita|le pansement|Una caja de tiritas.
la crema|la crème|Una crema para las manos.
de guardia|de garde|La farmacia de guardia.`,
d:`Yasmine: Buenas, ¿tiene algo para la tos?|Bonjour, vous avez quelque chose contre la toux ?
Farmacéutico: ¿Es una tos seca?|C'est une toux sèche ?
Yasmine: Sí, y también me duele la garganta.|Oui, et j'ai aussi mal à la gorge.
Farmacéutico: ¿Tiene alguna alergia?|Vous avez une allergie ?
Yasmine: No. ¿Necesito receta?|Non. Il me faut une ordonnance ?
Farmacéutico: No. Tome este jarabe tres veces al día.|Non. Prenez ce sirop trois fois par jour.
Yasmine: ¿Antes o después de comer?|Avant ou après manger ?
Farmacéutico: Después. Si no mejora, vaya al médico.|Après. Si ça ne va pas mieux, allez chez le médecin.`,
q:[["m","Où achète-t-on du poisson ?","en la pescadería",["en la panadería","en la librería","en la ferretería"],"pescado → pescadería."],
["m","« La farmacia de guardia » est…","la pharmacie de garde",["une garderie","la grande pharmacie","le gardien"],"Ouverte la nuit et les jours fériés."],
["m","« ¿Necesito receta? » à la pharmacie :","Il me faut une ordonnance ?",["Il me faut une recette ?","C'est cher ?","C'est ouvert ?"],"receta = recette ou ordonnance."],
["f","Una ___ de pan, por favor. (baguette)","barra","","una barra de pan."],
["m","Pour envoyer un colis, tu vas à…","Correos",["la pastelería","el estanco","el quiosco"],"C'est la poste."],
["o","Tome este jarabe tres veces al día","Prenez ce sirop trois fois par jour"]],
wr:"Décris la rue commerçante de ton quartier : quels magasins, à côté de quoi, à quelle heure ils ouvrent (8 phrases).",
rol:["À la pharmacie","On joue une scène : tu es pharmacienne et j'ai un petit problème de santé sans gravité. Pose-moi des questions, puis explique-moi comment prendre un sirop. C'est un exercice de langue. Commence."]},

{id:"invitada",gr:"vivre",lv:"A2",les:"13.1",t:"Invitée chez quelqu'un",es:"Como en tu casa",
g:`## Saluer
Entre femmes, et entre hommes et femmes, on fait souvent **dos besos** (deux bises). Entre hommes, une poignée de main ou une accolade. En Argentine, une seule bise. Tu peux toujours tendre la main si tu préfères.
## Arriver
- On apporte un petit quelque chose : un dessert, des fleurs. **He traído un postre.**
- L'hôte dit **Estás en tu casa** ou **Pasa, pasa** : fais comme chez toi, entre.
- Pour un dîner chez des amis, dix ou quinze minutes de retard ne choquent personne.
## À table
- **¡Que aproveche!** : bon appétit !
- **¿Quieres repetir?** : tu en reveux ? **Sí, un poquito más** ou **Estoy llena, gracias** (je n'ai plus faim).
- Dire non sans vexer : **Está buenísimo, pero no puedo más.**
## La sobremesa
Un mot sans équivalent français : le temps où l'on reste à table pour parler après le repas. Il peut durer deux heures. Partir juste après le dessert surprendrait.
## Tú ou usted ?
En Espagne, on tutoie vite. En Colombie ou au Mexique, **usted** est plus fréquent, même pour montrer de l'affection en Colombie.`,
k:"« Estoy llena » (j'ai assez mangé) avec estar. Et méfie-toi : « estoy embarazada » veut dire « je suis enceinte », pas « embarrassée » !",
v:`el anfitrión|l'hôte (qui reçoit)|El anfitrión abre la puerta.
el detalle|la petite attention|¡Qué detalle, gracias!
las flores|les fleurs|He traído flores.
repetir (comida)|se resservir|¿Quieres repetir?
estar lleno|avoir assez mangé|Estoy llena, gracias.
un poquito|un petit peu|Solo un poquito.
la sobremesa|le moment à table après le repas|La sobremesa dura dos horas.
charlar|bavarder|Charlamos hasta las seis.
saludar|saluer|Saluda a tu madre.
dar la mano|serrer la main|Me dio la mano.
educado|poli|Es un chico muy educado.
maleducado|impoli|¡Qué maleducado!
tutear|tutoyer|¿Nos tuteamos?
pasarlo bien|passer un bon moment|Lo hemos pasado muy bien.
la próxima vez|la prochaine fois|La próxima vez, en mi casa.
embarazada|enceinte|Mi prima está embarazada.`,
d:`Ana: ¡Hola, Yasmine! Pasa, estás en tu casa.|Salut Yasmine ! Entre, fais comme chez toi.
Yasmine: Gracias. He traído unos dulces de Túnez.|Merci. J'ai apporté des gâteaux de Tunisie.
Madre: ¡Qué detalle! Ana, pon la mesa.|Quelle gentille attention ! Ana, mets la table.
Yasmine: ¿Le ayudo, señora?|Je vous aide, madame ?
Madre: No, no. Y trátame de tú, por favor.|Non, non. Et tutoie-moi, s'il te plaît.
Ana: ¡Que aproveche!|Bon appétit !
Madre: ¿Quieres repetir, Yasmine?|Tu en reveux, Yasmine ?
Yasmine: Está buenísimo, pero estoy llena. Gracias.|C'est délicieux, mais j'ai assez mangé. Merci.
Ana: Pues ahora viene lo mejor: la sobremesa.|Eh bien maintenant vient le meilleur : la discussion à table.`,
q:[["m","« La sobremesa » est…","le temps passé à parler après le repas",["la nappe","le dessert","la table du salon"],"sobre + mesa."],
["m","Pour dire « j'ai assez mangé » :","Estoy llena",["Estoy embarazada","Tengo hambre","Soy buena"],"embarazada = enceinte !"],
["f","¡Que ___! (bon appétit)","aproveche","","Du verbe aprovechar."],
["m","« ¡Qué detalle! » :","Quelle gentille attention !",["Quel détail bizarre !","Quel dommage !","Quelle erreur !"],"Pour remercier d'un cadeau."],
["m","« Trátame de tú » :","Tutoie-moi",["Aide-moi","Traite-moi bien","Appelle-moi"],"tratar de usted = vouvoyer."],
["o","Lo hemos pasado muy bien en tu casa","Nous avons passé un très bon moment chez toi"]],
wr:"Écris un message de remerciement à la famille qui t'a invitée hier (80 mots).",
rol:["Dîner en famille","On joue une scène : tu es la mère d'une amie espagnole, très chaleureuse, et tu me reçois à dîner. Propose-moi à manger, insiste un peu, pose-moi des questions. Commence à la porte."]},

{id:"fiestas",gr:"vivre",lv:"B1",les:"11.1",t:"Fêtes et traditions",es:"Fiestas y tradiciones",
g:`## L'année en Espagne
- **Nochevieja**, 31 décembre : à minuit, on mange **las doce uvas de la suerte**, un grain de raisin à chaque coup de cloche.
- **Los Reyes Magos**, 6 janvier : ce sont les Rois mages qui apportent les cadeaux aux enfants. On partage **el roscón de Reyes**, une couronne avec une figurine cachée.
- **Las Fallas**, 15 au 19 mars, Valence : on brûle dans la rue d'immenses statues satiriques.
- **La Semana Santa** : processions, surtout en Andalousie.
- **La Feria de Abril**, Séville : robes de flamenca, musique, danse.
- **San Fermín**, 6 au 14 juillet, Pampelune : les courses de taureaux dans les rues, très critiquées aussi.
- **La Tomatina**, fin août, Buñol : bataille de tomates.
## En Amérique latine
- **El Día de Muertos**, 1er et 2 novembre, Mexique : une fête joyeuse. On prépare **un altar** avec photos, fleurs orange et plats préférés des disparus.
- **La quinceañera** : la grande fête des quinze ans d'une fille.
- **El Inti Raymi**, fin juin, Cuzco : la fête inca du soleil.
## Souhaiter
**¡Feliz Año!**, **¡Feliz Navidad!**, **¡Felices fiestas!** Pour les fêtes musulmanes, on peut dire **¡Feliz Eid!** ou **¡Feliz Ramadán!**`,
tb:[[["Fête","Quand","Où"],["las Fallas","mars","Valence"],["la Feria de Abril","avril ou mai","Séville"],["San Fermín","juillet","Pampelune"],["la Tomatina","août","Buñol"],["el Día de Muertos","novembre","Mexique"]]],
k:"« Que » + subjonctif pour souhaiter : que cumplas muchos más, que tengas un feliz año. C'est la leçon 11.1 en pleine action.",
v:`la Nochevieja|la nuit du Nouvel An|En Nochevieja comemos uvas.
la campanada|le coup de cloche|Son doce campanadas.
los Reyes Magos|les Rois mages|Los Reyes Magos traen regalos.
el roscón|la couronne des Rois|El roscón tiene una sorpresa.
la procesión|la procession|La procesión pasa por aquí.
el traje de flamenca|la robe de flamenca|Lleva un traje de flamenca.
los fuegos artificiales|les feux d'artifice|Vimos los fuegos artificiales.
la hoguera|le feu de joie|Encienden una hoguera.
disfrazarse|se déguiser|Me disfracé de bruja.
el carnaval|le carnaval|El carnaval de Cádiz.
la tradición|la tradition|Es una tradición antigua.
el altar|l'autel|El altar tiene flores.
la calavera|la tête de mort|Una calavera de azúcar.
el muerto|le mort|Recordamos a los muertos.
el día festivo|le jour férié|Mañana es día festivo.
Feliz Año Nuevo|bonne année|¡Feliz Año Nuevo a todos!`,
d:`Yasmine: ¿Qué hacéis en Nochevieja?|Que faites-vous à la Saint-Sylvestre ?
Ana: Cenamos en familia y a las doce comemos las uvas.|On dîne en famille et à minuit on mange le raisin.
Yasmine: ¿Doce uvas en doce segundos?|Douze grains en douze secondes ?
Ana: Una por campanada. El año pasado casi me ahogo.|Un par coup de cloche. L'an dernier j'ai failli m'étouffer.
Yasmine: ¿Y los regalos?|Et les cadeaux ?
Ana: Los niños esperan a los Reyes, el seis de enero.|Les enfants attendent les Rois, le six janvier.
Yasmine: En Túnez, para el Eid, los niños reciben dinero y dulces.|En Tunisie, pour l'Aïd, les enfants reçoivent de l'argent et des gâteaux.
Ana: ¡Qué bonito! Me gustaría que me invitaras.|Que c'est beau ! J'aimerais que tu m'invites.`,
q:[["m","À minuit le 31 décembre, les Espagnols mangent…","douze grains de raisin",["un gâteau de Rois","des churros","une grenade"],"Un par campanada, pour la chance."],
["m","Traditionnellement, qui apporte les cadeaux le 6 janvier ?","los Reyes Magos",["Papá Noel","San Fermín","la abuela"],"Aujourd'hui, Papá Noel passe aussi dans beaucoup de familles."],
["m","« El Día de Muertos » au Mexique est…","une fête joyeuse en souvenir des disparus",["un jour sans manger","un film d'horreur","une fête de mariage"],"Autels, fleurs, musique."],
["f","¡Feliz ___ Nuevo!","Año","","el año = l'année."],
["m","À Valence en mars, on brûle…","de grandes statues",["des tomates","des robes","des livres"],"Las Fallas."],
["o","Me gustaría que me invitaras a tu casa","J'aimerais que tu m'invites chez toi"]],
wr:"Raconte une fête de ton pays à un ami mexicain : préparation, repas, vêtements, ce que tu ressens (120 mots).",
rol:["Parler de nos fêtes","Discutons des fêtes et des traditions : raconte-moi en espagnol, à mon niveau, une fête d'un pays hispanophone, puis demande-moi de la comparer à une fête de mon pays."]},

{id:"vivir",gr:"vivre",lv:"B1",les:"13.1",t:"Horaires, gestes et petites différences",es:"La vida en España y en América Latina",
g:`## Un pays qui vit tard
On déjeune entre 14 h et 15 h 30, on dîne entre 21 h et 22 h 30. « Bonjour » se dit donc **buenos días** jusqu'au déjeuner, puis **buenas tardes** jusqu'au soir.
## La sieste, vraiment ?
Beaucoup d'Espagnols ne la font jamais en semaine. L'été, dans le Sud, elle reste précieuse : il fait 40 degrés.
## Des gestes utiles
- Toucher sa joue du bout des doigts, **¡qué cara!** : quel culot !
- Ouvrir et fermer les doigts vers le haut, **está lleno** : c'est bondé.
- Au Mexique, se tapoter le coude, **es codo** : il est radin.
## Espagne ou Amérique latine ?
Une même langue, des mots différents. Personne ne se trompe : tout le monde se comprend.
- **vosotros** s'emploie en Espagne ; ailleurs on dit **ustedes**, même entre amis.
- En Argentine, **vos tenés** remplace **tú tienes** : tu l'as entendu dans Violetta !
- Attention à **coger** : « prendre » en Espagne, mais un mot vulgaire au Mexique et en Argentine. Dis **tomar**.
## Quatre langues officielles… et plus
En Espagne on parle aussi catalan, galicien et basque. **Bon dia** à Barcelone, **egun on** à Bilbao : un petit effort très apprécié.`,
tb:[[["Espagne","Amérique latine","Français"],["el móvil","el celular","le portable"],["el ordenador","la computadora","l'ordinateur"],["el coche","el carro, el auto","la voiture"],["el piso","el departamento","l'appartement"],["la patata","la papa","la pomme de terre"],["conducir","manejar","conduire"]]],
k:"Choisis une variante pour parler, mais apprends à reconnaître les deux : tes chansons viennent d'Argentine, de Colombie, de Porto Rico, et tes séries d'Espagne.",
v:`el celular|le portable (Amérique latine)|¿Tienes celular?
la computadora|l'ordinateur (Amérique latine)|Una computadora nueva.
el carro|la voiture (Amérique latine)|Mi carro es rojo.
la papa|la pomme de terre (Amérique latine)|Papas fritas, por favor.
manejar|conduire (Amérique latine)|¿Sabes manejar?
chévere|super, cool (Caraïbes, Colombie)|¡Qué chévere!
el gesto|le geste|Es un gesto típico.
la costumbre|la coutume|Es una costumbre del sur.
la bulla|le vacarme|¡Cuánta bulla!
tacaño|radin|Mi tío es tacaño.
tener cara dura|avoir du culot|¡Qué cara dura tienes!
trasnochar|veiller tard|En verano trasnochamos.
madrugar|se lever très tôt|Mañana madrugo.
el acento|l'accent|Tiene acento argentino.
el malentendido cultural|le malentendu culturel|Fue un malentendido cultural.
echarse una siesta|faire une sieste|Me echo una siesta de veinte minutos.`,
d:`Yasmine: ¿Cenáis a las diez? ¡Yo a esa hora duermo!|Vous dînez à dix heures ? Moi à cette heure-là je dors !
Ana: En verano trasnochamos: hace menos calor.|En été on veille : il fait moins chaud.
Camila: En Argentina también cenamos tarde. ¿Vos a qué hora cenás?|En Argentine aussi on dîne tard. Toi, tu dînes à quelle heure ?
Yasmine: ¿«Vos cenás»? ¡Como en Violetta!|« Vos cenás » ? Comme dans Violetta !
Camila: ¡Claro! Es nuestro «tú».|Bien sûr ! C'est notre « tu ».
Ana: Y ella dice «computadora» y «auto».|Et elle dit « computadora » et « auto ».
Yasmine: Me encantan los dos acentos.|J'adore les deux accents.`,
q:[["m","En Argentine, « tú tienes » se dit…","vos tenés",["usted tiene","vosotros tenéis","tú tenías"],"C'est le voseo."],
["m","Au Mexique, pour « prendre le bus », évite…","coger",["tomar","usar","subir"],"Le mot y est vulgaire. Dis tomar el autobús."],
["m","« Madrugar » :","se lever très tôt",["veiller tard","faire la sieste","dîner"],"la madrugada = le petit matin."],
["f","En Colombia: ¡Qué ___! (super !)","chévere","","Aussi au Venezuela et à Porto Rico."],
["m","« El celular » se dit en Espagne…","el móvil",["el ordenador","el coche","el piso"],"Deux mots pour le portable."],
["o","En verano trasnochamos porque hace calor","En été nous veillons parce qu'il fait chaud"]],
wr:"Compare une journée en Tunisie et une journée en Espagne : horaires, repas, soirées (120 mots, avec más, menos, tan).",
rol:["Choc culturel","On joue une scène : tu es une amie argentine et tu me fais découvrir ton pays. Utilise « vos » et quelques mots d'Argentine, et explique-les-moi. Commence."]}
];
