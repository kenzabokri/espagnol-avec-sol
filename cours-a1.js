/* Niveau A1. Format d'une leçon :
   g = explication (## titre, - puce, **espagnol**), tb = tableaux [[entêtes],[ligne]...]
   v = vocabulaire "espagnol|français|exemple", d = dialogue "Qui: espagnol|français"
   q = questions : m (choix) [type, énoncé, bonne réponse, [fausses], explication]
                   f (trou)  [type, phrase ___, réponse(s), aide, explication]
                   o (ordre) [type, phrase, traduction]
   sp = consigne orale, wr = consigne écrite, k = astuce */
window.CH = window.CH || [];
CH.push({
n:1, lv:"A1", t:"Premiers pas", es:"Primeros pasos",
lessons:[
{t:"L'alphabet et la prononciation", es:"El alfabeto",
g:`L'espagnol se lit presque toujours comme il s'écrit. Une fois les sons appris, tu peux lire n'importe quel mot à voix haute.
## Les cinq voyelles, toujours les mêmes
- **a** comme dans « papa », **e** comme « é », **i** comme « i », **o** comme « eau ».
- **u** se dit « ou » : **luna** se lit « louna ».
- Il n'y a pas de sons « an, on, in » : dans **antes**, on entend bien le « a » puis le « n ».
## Les consonnes qui surprennent
- **j** (et **g** devant e, i) : un son raclé, comme le « kh » de l'arabe **خ**. **jamón**, **gente**.
- **ñ** se dit « gn » : **España**, **niño**.
- **ll** se dit à peu près « y » : **llamar**.
- **h** est toujours muette : **hola** se lit « ola ».
- **b** et **v** se prononcent pareil : **vaca** et **baca** sonnent identiques.
- **z** (et **c** devant e, i) : « th » anglais en Espagne, « s » en Amérique latine.
- **r** est un petit coup de langue (**pero**), **rr** et le r initial sont roulés longuement (**perro**, **rojo**).
## L'accent écrit
Il indique la syllabe forte : **café**, **teléfono**. Sans accent écrit : si le mot finit par une voyelle, n ou s, on appuie sur l'avant-dernière syllabe (**casa**) ; sinon sur la dernière (**hablar**).
## La ponctuation
Une question ou une exclamation s'ouvre avec un signe à l'envers : **¿Qué tal?** **¡Hola!**`,
k:"Si tu parles arabe, tu as déjà le son du j espagnol et le r roulé : deux difficultés de moins que la plupart des francophones.",
v:`la casa|la maison|La casa es grande.
el perro|le chien|El perro es rojo.
pero|mais|Sí, pero no.
el niño|l'enfant, le petit garçon|El niño habla español.
la gente|les gens|La gente es simpática.
el queso|le fromage|Me gusta el queso.
la calle|la rue|La calle es larga.
el año|l'année|¡Feliz año nuevo!
la ciudad|la ville|Sevilla es una ciudad.
el jamón|le jambon|El jamón es de España.`,
d:`Profesora: ¡Hola! ¿Cómo se escribe tu nombre?|Bonjour ! Comment s'écrit ton prénom ?
Yasmine: Se escribe con i griega: Y, A, S, M, I, N, E.|Ça s'écrit avec un i grec : Y, A, S, M, I, N, E.
Profesora: Muy bien. ¿Y tu ciudad?|Très bien. Et ta ville ?
Yasmine: Túnez, con zeta y con acento en la u.|Tunis, avec un z et un accent sur le u.
Profesora: ¡Perfecto! Bienvenida a la clase.|Parfait ! Bienvenue dans le cours.`,
q:[["m","Comment se prononce la lettre h dans « hola » ?","Elle est muette",["Comme un h anglais","Comme le j espagnol"],"Le h espagnol ne se prononce jamais."],
["m","Quel mot contient un r roulé longuement ?","perro",["pero","cara","tres"],"rr est toujours roulé longuement. « Pero » veut dire « mais », « perro » veut dire « chien »."],
["m","La lettre u se prononce…","ou",["u comme dans « lune »","eu"],"« Luna » se lit « louna »."],
["m","Dans « gente », le g se prononce comme…","le j espagnol",["le g de « gâteau »","le j français"],"Devant e et i, g a le même son que j."],
["m","Quelle question est bien écrite ?","¿Qué tal?",["Qué tal?","?Qué tal?"],"Il faut le signe ¿ au début et ? à la fin."],
["m","Sur quelle syllabe appuie-t-on dans « casa » ?","ca-",["-sa"],"Le mot finit par une voyelle : on appuie sur l'avant-dernière syllabe."]],
sp:"Épelle ton prénom et ta ville en espagnol, puis lis à voix haute : la casa, el perro, pero, el niño, la gente.",
wr:"Écris 5 mots espagnols que tu connais déjà et une courte phrase avec « es » (exemple : La casa es grande)."},

{t:"Saluer et se présenter", es:"¡Hola! Me llamo…",
g:`## Les pronoms personnels
On les utilise peu : la terminaison du verbe suffit. On dit **Soy Yasmine** plutôt que **Yo soy Yasmine**.
- **Tú** pour quelqu'un que tu tutoies, **usted** pour vouvoyer une personne.
- **Vosotros** (vous, un groupe d'amis) s'emploie en Espagne. En Amérique latine, on dit **ustedes**.
- **Nosotras**, **vosotras**, **ellas** pour un groupe uniquement féminin.
## Se présenter
- **Me llamo Yasmine** : je m'appelle Yasmine.
- **Soy de Túnez** : je suis de Tunisie.
- **Tengo veinte años** : j'ai vingt ans. Comme en français, l'âge se dit avec « avoir ».
- **Vivo en Túnez** : j'habite à Tunis.
## Demander
**¿Cómo te llamas?** · **¿De dónde eres?** · **¿Cuántos años tienes?** · **¿Dónde vives?**`,
tb:[[["Français","Espagnol"],["je","yo"],["tu","tú"],["il / elle / vous (politesse)","él / ella / usted"],["nous","nosotros / nosotras"],["vous (groupe)","vosotros / vosotras"],["ils / elles / vous (groupe, politesse)","ellos / ellas / ustedes"]]],
k:"Buenos días jusqu'au déjeuner, buenas tardes l'après-midi, buenas noches quand il fait nuit.",
v:`hola|salut, bonjour|¡Hola, Yasmine!
buenos días|bonjour (le matin)|Buenos días, profesora.
buenas tardes|bon après-midi|Buenas tardes a todos.
buenas noches|bonsoir, bonne nuit|Buenas noches, mamá.
¿cómo estás?|comment vas-tu ?|Hola, ¿cómo estás?
mucho gusto|enchantée|Mucho gusto, Diego.
hasta luego|à plus tard|Adiós, hasta luego.
gracias|merci|Muchas gracias.
por favor|s'il te plaît|Un café, por favor.
el nombre|le prénom, le nom|Mi nombre es Lucía.`,
d:`Diego: ¡Hola! ¿Cómo te llamas?|Salut ! Comment tu t'appelles ?
Yasmine: Me llamo Yasmine. ¿Y tú?|Je m'appelle Yasmine. Et toi ?
Diego: Soy Diego. ¿De dónde eres?|Je suis Diego. D'où viens-tu ?
Yasmine: Soy de Túnez. ¿Y tú, eres de Sevilla?|Je suis de Tunisie. Et toi, tu es de Séville ?
Diego: Sí, vivo aquí. ¡Mucho gusto!|Oui, j'habite ici. Enchanté !
Yasmine: Mucho gusto, Diego. ¡Hasta luego!|Enchantée, Diego. À plus tard !`,
q:[["f","Me ___ Yasmine.","llamo","je m'appelle","« Me llamo » : littéralement, « je m'appelle »."],
["m","Que réponds-tu à « ¿De dónde eres? » ?","Soy de Túnez.",["Tengo veinte años.","Estoy bien.","Me llamo Omar."],"« ¿De dónde…? » demande l'origine."],
["f","___ veinte años.","Tengo","j'ai (âge)","L'âge se dit avec tener."],
["m","À trois amies, en Espagne, tu dis…","vosotras",["ustedes","nosotras","tú"],"Vosotras : « vous » pour un groupe féminin qu'on tutoie."],
["o","¿Cómo te llamas?","Comment tu t'appelles ?"],
["o","Soy de Túnez y vivo en Sevilla","Je suis de Tunisie et j'habite à Séville"]],
sp:"Présente-toi pendant 30 secondes : ton prénom, ton âge, d'où tu viens, où tu habites.",
wr:"Écris ta présentation en 4 phrases : prénom, âge, origine, ville."},

{t:"Les articles, le genre et le nombre", es:"El, la, los, las",
g:`## Les articles
Ils s'accordent avec le nom, comme en français. Attention : **el** (le) n'a pas d'accent ; **él** (il) en a un.
## Masculin ou féminin ?
- Les noms en **-o** sont presque toujours masculins : **el libro**.
- Les noms en **-a** sont presque toujours féminins : **la mesa**.
- **-ción**, **-sión**, **-dad** : féminins. **la canción**, **la ciudad**.
- Exceptions à retenir : **el día**, **el problema**, **el mapa**, **la mano**, **la foto**.
## Le pluriel
- Voyelle finale : on ajoute **-s**. **libro → libros**
- Consonne finale : on ajoute **-es**. **ciudad → ciudades**
- **-z** devient **-ces** : **lápiz → lápices**
## Pas de « du, de la, des »
**Compro pan** : j'achète du pain. **Tengo amigos** : j'ai des amis.
## Contractions
**a + el = al**, **de + el = del** : **Voy al cine**, **el libro del profesor**.`,
tb:[[["","Masculin","Féminin"],["le, la","el libro","la mesa"],["les","los libros","las mesas"],["un, une","un libro","una mesa"],["quelques","unos libros","unas mesas"]]],
k:"Apprends toujours un nom avec son article : pas « mesa », mais « la mesa ».",
v:`el libro|le livre|El libro es nuevo.
la mesa|la table|El libro está en la mesa.
la silla|la chaise|Una silla, por favor.
el bolígrafo|le stylo|Tengo un bolígrafo azul.
el cuaderno|le cahier|El cuaderno es de Yasmine.
la mochila|le sac à dos|La mochila es grande.
el día|le jour|Un día en Sevilla.
la mano|la main|La mano de Ana.
la canción|la chanson|Es una canción española.
el lápiz|le crayon|Tengo dos lápices.`,
d:`Yasmine: Perdón, ¿cómo se dice « table » en español?|Pardon, comment dit-on « table » en espagnol ?
Diego: Se dice « la mesa ».|On dit « la mesa ».
Yasmine: ¿Y esto? ¿Es un lápiz?|Et ça ? C'est un crayon ?
Diego: No, es un bolígrafo. Los lápices están en la mochila.|Non, c'est un stylo. Les crayons sont dans le sac.
Yasmine: Gracias. Tengo un cuaderno y dos libros.|Merci. J'ai un cahier et deux livres.`,
q:[["m","___ mano","la",["el","los"],"« La mano » est féminin malgré le -o."],
["m","___ problema","el",["la","las"],"Les mots grecs en -ma (problema, tema, sistema) sont masculins."],
["f","un lápiz, dos ___","lápices","pluriel de lápiz","-z devient -ces au pluriel."],
["f","una ciudad, dos ___","ciudades","pluriel de ciudad","Consonne finale : on ajoute -es."],
["m","« J'achète du pain » se dit…","Compro pan",["Compro del pan","Compro el pan de"],"Pas d'article partitif en espagnol."],
["f","Voy ___ cine.","al","à + le","a + el = al"]],
sp:"Regarde autour de toi et nomme 6 objets avec leur article : la mesa, un libro…",
wr:"Écris 5 phrases avec « Tengo… » pour dire ce qu'il y a dans ton sac (au moins un pluriel)."},

{t:"Les nombres et les pays", es:"Números y países",
g:`## De 0 à 15, par cœur
**cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez, once, doce, trece, catorce, quince**
## De 16 à 29, en un seul mot
**dieciséis, diecisiete, dieciocho, diecinueve, veinte, veintiuno, veintidós, veintitrés…**
## À partir de 31, avec y
**treinta y uno**, **cuarenta y dos**, **cincuenta y cinco**. Le **y** se place seulement entre dizaines et unités : **ciento cinco** (105), sans y.
## Uno devient un ou una
**un libro**, **una mesa**, **veintiún años** (21 ans).
## Pays et nationalités
La nationalité s'accorde et s'écrit sans majuscule.
- **-o / -a** : **tunecino, tunecina**
- consonne : on ajoute **-a** au féminin : **español, española** ; **francés, francesa** (l'accent disparaît).
- **-í** et **-e** ne changent pas : **marroquí**, **canadiense**.`,
tb:[[["Dizaine","","Dizaine",""],["20","veinte","60","sesenta"],["30","treinta","70","setenta"],["40","cuarenta","80","ochenta"],["50","cincuenta","90","noventa"],["100","cien","1000","mil"]]],
k:"Sesenta (60) et setenta (70) se ressemblent : pense à seis → sesenta, siete → setenta.",
v:`Túnez|la Tunisie, Tunis|Soy de Túnez.
tunecina|tunisienne|Yasmine es tunecina.
España|l'Espagne|Vivo en España.
española|espagnole|Lucía es española.
Francia|la France|París está en Francia.
francés|français|Hablo francés y árabe.
Marruecos|le Maroc|Omar es de Marruecos.
el país|le pays|España es un país bonito.
el número|le numéro, le nombre|¿Cuál es tu número?
el idioma|la langue|El español es un idioma fácil.`,
d:`Lucía: ¿Cuántos años tienes, Yasmine?|Quel âge as-tu, Yasmine ?
Yasmine: Tengo veintidós años. ¿Y tú?|J'ai vingt-deux ans. Et toi ?
Lucía: Yo tengo treinta y uno. ¿Eres francesa?|Moi, j'en ai trente et un. Tu es française ?
Yasmine: No, soy tunecina, pero hablo francés.|Non, je suis tunisienne, mais je parle français.
Lucía: ¡Qué bien! ¿Cuál es tu número de teléfono?|Super ! Quel est ton numéro de téléphone ?
Yasmine: Es el seis, quince, cuarenta, setenta y dos.|C'est le six, quinze, quarante, soixante-douze.`,
q:[["m","15 se dit…","quince",["cinco","catorce","cincuenta"],"Cinco = 5, quince = 15, cincuenta = 50."],
["m","70 se dit…","setenta",["sesenta","siete","setecientos"],"siete → setenta."],
["f","Yasmine es ___ (Túnez).","tunecina","nationalité, féminin","Au féminin : tunecina."],
["f","Lucía es ___ (España).","española","nationalité, féminin","español → española."],
["m","34 se dit…","treinta y cuatro",["treintacuatro","treinta cuatro"],"À partir de 31, on met « y »."],
["m","21 livres :","veintiún libros",["veintiuno libros","veinte y un libros"],"Uno perd son o devant un nom masculin."]],
sp:"Dis ton âge, ton numéro de téléphone inventé chiffre par chiffre, puis compte de 10 à 20.",
wr:"Présente trois personnes (réelles ou inventées) : prénom, âge en lettres, nationalité, langue parlée."}
],
read:{t:"La clase de español",x:`¡Hola! Me llamo Yasmine y tengo veintidós años. Soy tunecina, de la ciudad de Túnez, pero vivo en Sevilla. En la clase de español hay doce estudiantes. Omar es de Marruecos y tiene veinticinco años. Marie es francesa y habla tres idiomas: francés, inglés y español. La profesora se llama Lucía. Es española y es muy simpática. Tengo un libro, dos cuadernos y muchos amigos nuevos.`,
q:[["¿Cuántos años tiene Omar?","25",["22","12"]],["¿De dónde es la profesora?","De España",["De Túnez","De Francia"]],["¿Cuántos idiomas habla Marie?","Tres",["Dos","Doce"]]]},
ear:["Me llamo Yasmine y soy de Túnez.","Tengo un cuaderno y dos libros."],
write:"Écris une présentation de 5 phrases minimum : prénom, âge, nationalité, ville, langues, et une phrase de salutation.",
speak:"Réponds à voix haute : ¿Cómo te llamas? ¿De dónde eres? ¿Cuántos años tienes? ¿Dónde vives?",
model:"¡Hola! Me llamo Sara y tengo veinte años. Soy tunecina y vivo en Túnez. Hablo árabe, francés y un poco de español. ¡Mucho gusto!"
},{
n:2, lv:"A1", t:"Moi et ma famille", es:"Mi familia y yo",
lessons:[
{t:"Le verbe SER", es:"Ser: quién soy",
g:`L'espagnol a deux verbes « être ». Le premier, **ser**, dit ce qu'une chose ou une personne **est par nature**.
## Quand utiliser ser
- Identité : **Soy Yasmine.**
- Origine : **Es de Sevilla.**
- Métier : **Es médica.** (sans article, comme en français)
- Caractère et physique : **Mi hermana es alta y simpática.**
- Matière et possession : **La mesa es de madera. El libro es de Ana.**
- Heure et date : **Son las tres. Hoy es lunes.**`,
tb:[[["","SER"],["yo","soy"],["tú","eres"],["él, ella, usted","es"],["nosotros","somos"],["vosotros","sois"],["ellos, ustedes","son"]]],
k:"Identité, origine, métier, caractère, matière, heure : si c'est une définition, c'est ser.",
v:`el médico / la médica|le médecin|Mi madre es médica.
el profesor / la profesora|le professeur, la professeure|Lucía es profesora.
el ingeniero / la ingeniera|l'ingénieur, l'ingénieure|Soy ingeniera.
el camarero / la camarera|le serveur, la serveuse|Diego es camarero.
el abogado / la abogada|l'avocat, l'avocate|Ana es abogada.
el estudiante / la estudiante|l'étudiant, l'étudiante|Somos estudiantes.
alto|grand (taille)|Mi padre es alto.
bajo|petit (taille)|Mi abuela es baja.
simpático|sympathique|Sois muy simpáticos.
inteligente|intelligent|Es una chica inteligente.`,
d:`Diego: Yasmine, ¿eres estudiante?|Yasmine, tu es étudiante ?
Yasmine: Sí, soy estudiante de ingeniería. ¿Y tú?|Oui, je suis étudiante en ingénierie. Et toi ?
Diego: Yo soy camarero, pero también soy músico.|Moi, je suis serveur, mais je suis aussi musicien.
Yasmine: ¡Qué interesante! ¿Tus amigos son músicos?|Intéressant ! Tes amis sont musiciens ?
Diego: Sí, somos un grupo de cuatro. Son muy simpáticos.|Oui, on est un groupe de quatre. Ils sont très sympas.`,
q:[["f","Nosotros ___ estudiantes.","somos","être","nosotros → somos"],
["f","¿Tú ___ de Sevilla?","eres","être","tú → eres"],
["m","« Ma mère est médecin »","Mi madre es médica.",["Mi madre es una médica.","Mi madre está médica."],"Métier = ser, sans article."],
["f","Los libros ___ de Ana.","son","être","Possession : ser de."],
["m","Quel emploi n'utilise PAS ser ?","Dire où se trouve un objet",["Dire son métier","Dire l'heure","Dire sa nationalité"],"La localisation se dit avec estar : leçon suivante."],
["o","Mi hermana es alta y muy simpática","Ma sœur est grande et très sympathique"]],
sp:"Décris-toi avec 5 phrases qui commencent par Soy… (nationalité, études ou métier, caractère, physique).",
wr:"Décris deux personnes de ta famille avec ser : métier, physique, caractère."},

{t:"Le verbe ESTAR", es:"Estar: cómo y dónde estoy",
g:`Le second verbe « être », **estar**, dit **dans quel état** ou **à quel endroit** on se trouve.
## Quand utiliser estar
- État physique ou émotion : **Estoy cansada. Está contento.**
- Lieu : **El baño está a la derecha.**
- Résultat : **La puerta está abierta.**
- Action en cours, avec le gérondif : **Estoy estudiando** (je suis en train d'étudier).
## Ser ou estar : le sens change
- **Es aburrido** : il est ennuyeux. **Está aburrido** : il s'ennuie.
- **Es lista** : elle est intelligente. **Está lista** : elle est prête.
- **Es buena** : elle est gentille. **Está buena** (la sopa) : elle a bon goût.`,
tb:[[["","ESTAR","SER (rappel)"],["yo","estoy","soy"],["tú","estás","eres"],["él, ella, usted","está","es"],["nosotros","estamos","somos"],["vosotros","estáis","sois"],["ellos, ustedes","están","son"]]],
k:"Pour décider : « comment tu te sens et où tu es » → estar. « Ce que tu es » → ser.",
v:`cansado|fatigué|Estoy cansada hoy.
contento|content|Diego está contento.
triste|triste|¿Por qué estás triste?
enfermo|malade|Omar está enfermo.
nervioso|stressé, nerveux|Estoy nerviosa por el examen.
ocupado|occupé|Estamos ocupados.
aquí|ici|Estoy aquí.
cerca de|près de|La escuela está cerca de mi casa.
lejos de|loin de|Túnez está lejos de Madrid.
a la derecha|à droite|El baño está a la derecha.
a la izquierda|à gauche|El café está a la izquierda.`,
d:`Lucía: Hola, Omar. ¿Dónde estás?|Salut Omar. Où es-tu ?
Omar: Estoy en casa. Estoy un poco enfermo.|Je suis à la maison. Je suis un peu malade.
Lucía: ¡Pobre! ¿Y Yasmine? ¿Está contigo?|Le pauvre ! Et Yasmine ? Elle est avec toi ?
Omar: No, está en la biblioteca. Está nerviosa por el examen.|Non, elle est à la bibliothèque. Elle est stressée par l'examen.
Lucía: ¿La biblioteca está cerca de la escuela?|La bibliothèque est près de l'école ?
Omar: Sí, está a la derecha del café.|Oui, elle est à droite du café.`,
q:[["f","Yo ___ cansada.","estoy","être (état)","État passager : estar."],
["m","Sevilla ___ en España.","está",["es","hay"],"Localisation : estar, même si la ville ne bouge pas !"],
["m","Mi hermana ___ inteligente.","es",["está"],"Trait de caractère : ser."],
["m","« Il s'ennuie »","Está aburrido.",["Es aburrido.","Es aburrida."],"Es aburrido = il est ennuyeux."],
["f","¿Dónde ___ los libros?","están","être (lieu)","Lieu, pluriel → están."],
["o","El café está a la izquierda de la escuela","Le café est à gauche de l'école"]],
sp:"Dis comment tu te sens aujourd'hui et où tu te trouves, puis où sont trois objets près de toi.",
wr:"Écris 3 phrases avec ser et 3 phrases avec estar sur toi-même."},

{t:"TENER et la famille", es:"Tener y la familia",
g:`**Tener** (avoir) sert à parler de ce qu'on possède, de sa famille et de son âge.
## Tener dans les sensations
Là où le français dit « j'ai faim », l'espagnol aussi utilise « avoir » :
- **Tengo hambre** (faim), **tengo sed** (soif), **tengo sueño** (sommeil)
- **Tengo frío** (froid), **tengo calor** (chaud), **tengo miedo** (peur)
- **Tienes razón** : tu as raison.
Pour dire « très », on emploie **mucho / mucha** : **Tengo mucha hambre**, **tengo mucho frío**.
## Tener que + infinitif : devoir
**Tengo que estudiar** : je dois étudier.
## La famille au pluriel
**los padres** = les parents, **los hermanos** = les frères et sœurs, **los hijos** = les enfants, **los abuelos** = les grands-parents.`,
tb:[[["","TENER"],["yo","tengo"],["tú","tienes"],["él, ella, usted","tiene"],["nosotros","tenemos"],["vosotros","tenéis"],["ellos, ustedes","tienen"]]],
k:"Los padres = les parents (père et mère). Los parientes = les parents au sens de la famille élargie.",
v:`el padre|le père|Mi padre es profesor.
la madre|la mère|Mi madre tiene cincuenta años.
el hermano|le frère|Tengo un hermano.
la hermana|la sœur|Mi hermana es pequeña.
el abuelo|le grand-père|Mi abuelo vive con nosotros.
la abuela|la grand-mère|Mi abuela cocina muy bien.
el hijo|le fils|Tienen un hijo.
la hija|la fille (de quelqu'un)|Mi tía tiene dos hijas.
el tío|l'oncle|Mi tío está en Francia.
el primo|le cousin|Tengo muchos primos.
el marido|le mari|Su marido es ingeniero.
la mujer|la femme, l'épouse|La mujer de Pablo es médica.`,
d:`Lucía: ¿Tienes hermanos, Yasmine?|Tu as des frères et sœurs, Yasmine ?
Yasmine: Sí, tengo un hermano y dos hermanas.|Oui, j'ai un frère et deux sœurs.
Lucía: ¿Cuántos años tiene tu hermano?|Quel âge a ton frère ?
Yasmine: Tiene quince años. ¿Y tú, tienes hijos?|Il a quinze ans. Et toi, tu as des enfants ?
Lucía: Sí, tengo una hija de tres años. ¡Siempre tiene hambre!|Oui, j'ai une fille de trois ans. Elle a toujours faim !
Yasmine: ¡Qué graciosa! Yo también tengo hambre ahora.|Qu'elle est drôle ! Moi aussi, j'ai faim maintenant.`,
q:[["f","Yo ___ dos hermanas.","tengo","avoir","yo → tengo"],
["f","Mis padres ___ una casa grande.","tienen","avoir","ellos → tienen"],
["m","« J'ai très faim »","Tengo mucha hambre.",["Soy mucha hambre.","Tengo muy hambre.","Estoy hambre."],"Hambre est un nom : on emploie mucha, pas muy."],
["m","« Los padres » signifie…","les parents",["les pères seulement","les cousins"],"Le masculin pluriel englobe père et mère."],
["f","Tengo ___ estudiar.","que","je dois étudier","tener que + infinitif = devoir."],
["o","Mi hermano tiene quince años","Mon frère a quinze ans"]],
sp:"Présente ta famille : combien de frères et sœurs, leurs prénoms, leurs âges, ce qu'ils font.",
wr:"Décris ta famille en 6 phrases avec tener et ser."},

{t:"HAY et la maison", es:"Hay: mi casa",
g:`**Hay** veut dire « il y a ». Il ne change jamais, au singulier comme au pluriel.
**Hay una mesa. Hay tres sillas.**
## Hay ou está ?
- **Hay** + un, una, un nombre, muchos, ou rien : on annonce qu'une chose existe. **Hay un banco en mi calle.**
- **El, la, mi** + **está** : on situe une chose déjà connue. **El banco está en mi calle.**
## Situer dans l'espace
**en** (dans, sur), **encima de** (au-dessus de), **debajo de** (sous), **al lado de** (à côté de), **delante de** (devant), **detrás de** (derrière), **entre** (entre).
- **El gato está debajo de la mesa.**
- **La cocina está al lado del salón.**`,
k:"Test rapide : si tu peux dire « il y a », c'est hay. Si tu dis « le… est », c'est está.",
v:`la cocina|la cuisine|En la cocina hay una mesa.
el salón|le salon|El salón es grande.
el dormitorio|la chambre|Hay tres dormitorios.
el baño|la salle de bains, les toilettes|¿Dónde está el baño?
la ventana|la fenêtre|La ventana está abierta.
la puerta|la porte|La puerta es azul.
la cama|le lit|El gato está en la cama.
el armario|l'armoire|La ropa está en el armario.
debajo de|sous|Está debajo de la mesa.
al lado de|à côté de|Vivo al lado del parque.
el piso|l'appartement|Vivo en un piso pequeño.`,
d:`Yasmine: Busco una habitación. ¿Cómo es el piso?|Je cherche une chambre. Comment est l'appartement ?
Ana: Es bonito. Hay tres dormitorios, un salón y una cocina.|Il est joli. Il y a trois chambres, un salon et une cuisine.
Yasmine: ¿Cuántos baños hay?|Combien de salles de bains y a-t-il ?
Ana: Hay dos. Tu baño está al lado del dormitorio.|Il y en a deux. Ta salle de bains est à côté de la chambre.
Yasmine: ¿Y hay un supermercado cerca?|Et il y a un supermarché près d'ici ?
Ana: Sí, está detrás de la casa. ¡Es muy práctico!|Oui, il est derrière la maison. C'est très pratique !`,
q:[["m","En mi calle ___ dos cafés.","hay",["están","son","hayn"],"Il y a + nombre : hay, invariable."],
["m","El café ___ al lado del banco.","está",["hay","es"],"Article défini + lieu : estar."],
["f","El gato está ___ de la mesa.","debajo","sous","debajo de = sous"],
["m","« Où sont les toilettes ? »","¿Dónde está el baño?",["¿Dónde hay el baño?","¿Dónde es el baño?"],"El baño est défini : estar."],
["f","¿Cuántos dormitorios ___?","hay","y a-t-il","Hay sert aussi pour la question."],
["o","La cocina está al lado del salón","La cuisine est à côté du salon"]],
sp:"Décris ta maison pièce par pièce : ce qu'il y a (hay) et où se trouvent les choses (está).",
wr:"Écris une petite annonce pour ton logement idéal : pièces, meubles, situation (6 phrases)."}
],
read:{t:"La familia de Yasmine",x:`La familia de Yasmine es grande. Su padre se llama Karim y es profesor de matemáticas. Su madre, Leila, es médica y trabaja en un hospital. Yasmine tiene un hermano y dos hermanas. Su hermano tiene quince años y es muy alto. La casa de la familia está cerca del mar. Hay cuatro dormitorios, un salón grande y una cocina. En la cocina siempre está la abuela: cocina muy bien. Hoy Yasmine está un poco triste porque su familia está lejos, pero también está contenta porque tiene nuevos amigos en Sevilla.`,
q:[["¿Cuál es la profesión de la madre?","Médica",["Profesora","Abogada"]],["¿Dónde está la casa de la familia?","Cerca del mar",["Lejos del mar","En Sevilla"]],["¿Por qué está triste Yasmine?","Porque su familia está lejos",["Porque no tiene amigos","Porque está enferma"]]]},
ear:["Mi hermana es alta y simpática.","El baño está al lado de la cocina."],
write:"Décris ta famille et ta maison (7 phrases minimum). Utilise au moins une fois ser, estar, tener et hay.",
speak:"Réponds à voix haute : ¿Cómo es tu familia? ¿Cuántos hermanos tienes? ¿Cómo es tu casa? ¿Cómo estás hoy?",
model:"Mi familia es pequeña. Tengo un hermano; se llama Amine y tiene dieciocho años. Mi madre es profesora y mi padre es ingeniero. Vivimos en un piso cerca del centro. Hay tres dormitorios y un salón. La cocina está al lado del salón. Hoy estoy contenta."
},{
n:3, lv:"A1", t:"Ma journée", es:"Mi día a día",
lessons:[
{t:"Les verbes en -AR au présent", es:"Hablar, estudiar, trabajar",
g:`Les verbes espagnols finissent en **-ar**, **-er** ou **-ir**. On enlève la terminaison et on ajoute celle de la personne.
## Les terminaisons en -ar
**-o, -as, -a, -amos, -áis, -an**
**hablar → hablo, hablas, habla, hablamos, habláis, hablan**
## À quoi sert le présent ?
- Une habitude : **Estudio todos los días.**
- Une vérité : **Lucía trabaja en Sevilla.**
- Un futur proche déjà décidé : **Mañana trabajo.**
## Petits mots de liaison
**Escucho música** : écouter ne prend pas de préposition pour une chose. Mais pour une personne, on ajoute **a** : **Escucho a mi madre. Llamo a Diego.**`,
tb:[[["","hablar","trabajar"],["yo","hablo","trabajo"],["tú","hablas","trabajas"],["él, ella, usted","habla","trabaja"],["nosotros","hablamos","trabajamos"],["vosotros","habláis","trabajáis"],["ellos, ustedes","hablan","trabajan"]]],
k:"Le a devant une personne (Llamo a Diego) n'existe pas en français : c'est l'une des erreurs les plus fréquentes.",
v:`hablar|parler|Hablo árabe y francés.
estudiar|étudier|Estudio en la universidad.
trabajar|travailler|Mi padre trabaja mucho.
escuchar|écouter|Escuchamos música.
mirar|regarder|¿Miras la tele?
comprar|acheter|Compro fruta en el mercado.
cocinar|cuisiner|Mi abuela cocina bien.
llamar|appeler|Llamo a mi madre.
llegar|arriver|Llegas tarde.
bailar|danser|Bailan flamenco.
caminar|marcher|Camino por la playa.`,
d:`Diego: ¿Qué estudias, Yasmine?|Qu'est-ce que tu étudies, Yasmine ?
Yasmine: Estudio ingeniería y también estudio español.|J'étudie l'ingénierie et j'étudie aussi l'espagnol.
Diego: Hablas muy bien. ¿Trabajas también?|Tu parles très bien. Tu travailles aussi ?
Yasmine: No, no trabajo. Por la tarde escucho música o llamo a mi familia.|Non, je ne travaille pas. L'après-midi, j'écoute de la musique ou j'appelle ma famille.
Diego: Mis amigos y yo bailamos los viernes. ¿Bailas?|Mes amis et moi, on danse le vendredi. Tu danses ?
Yasmine: ¡Claro!|Bien sûr !`,
q:[["f","Yo ___ español. (hablar)","hablo","","yo → -o"],
["f","Nosotros ___ en Sevilla. (trabajar)","trabajamos","","nosotros → -amos"],
["f","¿Tú ___ música? (escuchar)","escuchas","","tú → -as"],
["m","« J'appelle ma mère »","Llamo a mi madre.",["Llamo mi madre.","Llama a mi madre."],"Devant une personne, on ajoute a."],
["m","Ellos ___ flamenco.","bailan",["bailamos","baila","bailas"],"ellos → -an"],
["o","Mi abuela cocina muy bien","Ma grand-mère cuisine très bien"]],
sp:"Dis 6 choses que tu fais dans la semaine avec des verbes en -ar.",
wr:"Écris 6 phrases sur toi et tes amis avec 6 verbes en -ar différents."},

{t:"Les verbes en -ER et -IR, la nourriture", es:"Comer, beber, vivir",
g:`## Les terminaisons
- **-er** : **-o, -es, -e, -emos, -éis, -en**
- **-ir** : **-o, -es, -e, -imos, -ís, -en**
Les deux groupes sont identiques, sauf pour **nosotros** et **vosotros**.
## Quelques « yo » particuliers
**ver → veo** (voir), **hacer → hago** (faire), **salir → salgo** (sortir), **saber → sé** (savoir), **conocer → conozco** (connaître).
## Les repas
- **desayunar** : prendre le petit-déjeuner
- **comer** : manger, et aussi déjeuner (vers 14 h en Espagne)
- **cenar** : dîner (vers 21 h)
## Quantités
**un poco de pan**, **mucha fruta**, **un vaso de agua**, **un kilo de tomates**.`,
tb:[[["","comer","vivir"],["yo","como","vivo"],["tú","comes","vives"],["él, ella, usted","come","vive"],["nosotros","comemos","vivimos"],["vosotros","coméis","vivís"],["ellos, ustedes","comen","viven"]]],
k:"El agua est féminin malgré « el » : on dit el agua fría. On évite juste « la a- » quand le a est accentué.",
v:`comer|manger, déjeuner|Comemos a las dos.
beber|boire|Bebo mucha agua.
leer|lire|Leo un libro en español.
escribir|écrire|Escribes muy bien.
vivir|vivre, habiter|Viven en Sevilla.
el pan|le pain|Como pan con aceite.
la fruta|les fruits|La fruta es buena.
la carne|la viande|No como carne.
el pescado|le poisson|El pescado está rico.
la verdura|les légumes|Como mucha verdura.
el arroz|le riz|La paella es de arroz.
la leche|le lait|Bebo leche por la mañana.
el agua|l'eau|Un vaso de agua, por favor.`,
d:`Ana: ¿Qué comes por la mañana?|Qu'est-ce que tu manges le matin ?
Yasmine: Como pan con aceite y bebo té. ¿Y vosotros?|Je mange du pain avec de l'huile et je bois du thé. Et vous ?
Ana: Nosotros bebemos café y comemos fruta.|Nous, on boit du café et on mange des fruits.
Yasmine: ¿A qué hora coméis en España?|À quelle heure déjeunez-vous en Espagne ?
Ana: A las dos o a las tres. Y cenamos a las nueve.|À deux ou trois heures. Et on dîne à neuf heures.
Yasmine: ¡Qué tarde! En Túnez comemos a la una.|Que c'est tard ! En Tunisie, on déjeune à une heure.`,
q:[["f","Yo ___ mucha agua. (beber)","bebo","","yo → -o"],
["f","Nosotros ___ en un piso. (vivir)","vivimos","","-ir : nosotros → -imos"],
["f","Nosotros ___ a las dos. (comer)","comemos","","-er : nosotros → -emos"],
["m","« Je fais » se dit…","hago",["hazo","haco","hace"],"Hacer est irrégulier à yo."],
["m","Quel repas est « la cena » ?","le dîner",["le petit-déjeuner","le déjeuner"],"cenar = dîner"],
["m","Ellos ___ un libro.","leen",["leemos","lee","lean"],"ellos → -en"]],
sp:"Raconte ce que tu manges et bois le matin, à midi et le soir.",
wr:"Écris le menu de ta journée idéale en 6 phrases (desayuno, como, ceno, bebo…)."},

{t:"Les verbes irréguliers essentiels", es:"Ir, hacer, querer, poder, venir",
g:`Ces cinq verbes reviennent dans presque toutes les conversations.
## Aller : ir a
**Voy a la universidad. Vamos al cine.** On emploie **a** pour la destination et **en** pour le transport : **Voy en autobús.** Mais **a pie** : à pied.
## Vouloir : querer (e → ie)
**Quiero un café. Quiero aprender español.** Avec une personne, **te quiero** veut dire « je t'aime ».
## Pouvoir : poder (o → ue)
**¿Puedes hablar más despacio?** : tu peux parler plus lentement ?
## Venir et faire
**¿Vienes conmigo?** : tu viens avec moi ? **¿Qué haces?** : que fais-tu ?
## La « botte »
Dans querer et poder, la voyelle change partout **sauf** avec nosotros et vosotros.`,
tb:[[["","ir","hacer","querer","poder","venir"],["yo","voy","hago","quiero","puedo","vengo"],["tú","vas","haces","quieres","puedes","vienes"],["él, ella","va","hace","quiere","puede","viene"],["nosotros","vamos","hacemos","queremos","podemos","venimos"],["vosotros","vais","hacéis","queréis","podéis","venís"],["ellos","van","hacen","quieren","pueden","vienen"]]],
k:"Conmigo = avec moi, contigo = avec toi. On ne dit pas « con mí ».",
v:`ir|aller|Voy a la playa.
hacer|faire|¿Qué haces hoy?
querer|vouloir, aimer|Quiero un té.
poder|pouvoir|No puedo ir.
venir|venir|¿Vienes a la fiesta?
el cine|le cinéma|Vamos al cine.
la playa|la plage|La playa está cerca.
el mercado|le marché|Voy al mercado.
en autobús|en bus|Vengo en autobús.
a pie|à pied|Voy a pie.
conmigo|avec moi|¿Quieres venir conmigo?
los deberes|les devoirs|Hago los deberes.`,
d:`Diego: ¿Qué haces esta tarde?|Qu'est-ce que tu fais cet après-midi ?
Yasmine: Hago los deberes. ¿Por qué?|Je fais mes devoirs. Pourquoi ?
Diego: Vamos al cine. ¿Quieres venir?|On va au cinéma. Tu veux venir ?
Yasmine: Quiero, pero no puedo. Tengo un examen mañana.|Je veux bien, mais je ne peux pas. J'ai un examen demain.
Diego: ¿Y el sábado? Vamos a la playa en autobús.|Et samedi ? On va à la plage en bus.
Yasmine: ¡El sábado sí! Voy con vosotros.|Samedi, oui ! Je viens avec vous.`,
q:[["f","Yo ___ al mercado. (ir)","voy","","ir : yo → voy"],
["f","¿Tú ___ un café? (querer)","quieres","","e → ie"],
["f","Nosotros no ___ venir. (poder)","podemos","","Nosotros garde le o : podemos."],
["m","« Je vais au cinéma »","Voy al cine.",["Voy en el cine.","Voy a el cine."],"Destination : a ; a + el = al."],
["m","« Tu viens avec moi ? »","¿Vienes conmigo?",["¿Vienes con mí?","¿Vienes con yo?"],"Avec moi = conmigo."],
["o","No puedo ir porque tengo un examen","Je ne peux pas y aller parce que j'ai un examen"]],
sp:"Invite un ami à faire quelque chose ce week-end, puis refuse une invitation en donnant une raison.",
wr:"Écris un message à un ami : propose une sortie, dis où vous allez et comment (5 phrases)."},

{t:"L'heure, les jours et la routine", es:"¿Qué hora es?",
g:`## Dire l'heure
**Es la una.** Pour toutes les autres : **Son las dos, son las tres…**
- **y cuarto** (et quart), **y media** (et demie), **menos cuarto** (moins le quart)
- **Son las ocho y diez. Son las nueve menos veinte.**
- **de la mañana, de la tarde, de la noche**
## À quelle heure ?
**¿A qué hora…? A las ocho.** Attention : **Son las ocho** (il est 8 h) mais **A las ocho** (à 8 h).
## Les jours
**lunes, martes, miércoles, jueves, viernes, sábado, domingo** : masculins, sans majuscule.
**El lunes** : lundi. **Los lunes** : le lundi, tous les lundis.
## La date
**Hoy es martes, 3 de mayo.** Les mois : **enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre.**
## Première routine
**Me levanto** (je me lève), **me ducho** (je me douche), **me acuesto** (je me couche). On verra ces verbes en détail au niveau A2.`,
k:"Por la mañana = le matin (sans heure). De la mañana = du matin (après une heure) : a las ocho de la mañana.",
v:`la hora|l'heure|¿Qué hora es?
la mañana|le matin|Estudio por la mañana.
la tarde|l'après-midi|Trabajo por la tarde.
la noche|la nuit, le soir|Leo por la noche.
hoy|aujourd'hui|Hoy es lunes.
mañana|demain|Mañana voy a clase.
la semana|la semaine|La semana tiene siete días.
el fin de semana|le week-end|El fin de semana descanso.
temprano|tôt|Me levanto temprano.
tarde|tard|Llego tarde.
siempre|toujours|Siempre desayuno.
después|après|Después, voy a casa.`,
d:`Omar: ¿Qué hora es?|Quelle heure est-il ?
Yasmine: Son las ocho y media.|Il est huit heures et demie.
Omar: ¡Uf! ¿A qué hora es la clase?|Ouf ! À quelle heure est le cours ?
Yasmine: A las nueve menos cuarto. ¡Vamos tarde!|À neuf heures moins le quart. On est en retard !
Omar: ¿Tú te levantas temprano?|Tu te lèves tôt, toi ?
Yasmine: Sí, me levanto a las siete y después desayuno.|Oui, je me lève à sept heures et après je prends le petit-déjeuner.`,
q:[["m","13 h 00 :","Es la una.",["Son la una.","Son las una."],"Seule l'heure « une » est au singulier."],
["m","8 h 45 :","Son las nueve menos cuarto.",["Son las ocho menos cuarto.","Son las nueve y cuarto."],"Moins le quart = menos cuarto."],
["f","La clase es ___ las diez.","a","à (heure)","À quelle heure → a las…"],
["m","« Le lundi, j'étudie » (chaque lundi)","Los lunes estudio.",["El lunes estudio.","En lunes estudio."],"Los + jour = une habitude."],
["m","Quel jour vient après miércoles ?","jueves",["martes","viernes"],"miércoles = mercredi, jueves = jeudi"],
["o","Me levanto a las siete de la mañana","Je me lève à sept heures du matin"]],
sp:"Raconte ta journée habituelle : « Me levanto a las…, desayuno…, voy a… ». Donne au moins 4 heures.",
wr:"Écris ton emploi du temps d'une journée normale avec 6 horaires en lettres."}
],
read:{t:"Un día normal en Sevilla",x:`Me levanto a las siete y media de la mañana. Desayuno pan con aceite y bebo un té. A las ocho y cuarto voy a la universidad en autobús. Las clases empiezan a las nueve. Como a las dos con Omar y Marie en un restaurante pequeño: siempre comemos arroz o pescado. Por la tarde estudio en la biblioteca y hago los deberes. Los martes y los jueves bailo flamenco con Ana. Ceno a las nueve, llamo a mi madre y leo un poco. Los sábados no estudio: voy a la playa con mis amigos.`,
q:[["¿Cómo va a la universidad?","En autobús",["A pie","En coche"]],["¿Qué hace los martes?","Baila flamenco",["Va a la playa","No estudia"]],["¿A qué hora come?","A las dos",["A las nueve","A la una"]]]},
ear:["Voy a la universidad en autobús.","Son las nueve menos cuarto."],
write:"Raconte une journée habituelle, du lever au coucher (8 phrases, 4 horaires, au moins un verbe irrégulier).",
speak:"Réponds à voix haute : ¿A qué hora te levantas? ¿Qué comes a mediodía? ¿Qué haces por la tarde? ¿Adónde vas el sábado?",
model:"Me levanto a las siete. Desayuno pan y leche. A las ocho voy a la universidad a pie. Como a la una con mis amigas. Por la tarde estudio y hago los deberes. A las ocho ceno con mi familia. Después leo un poco. Los domingos no hago nada: descanso."
},{
n:4, lv:"A1", t:"Poser des questions, décrire", es:"Preguntar y describir",
lessons:[
{t:"Poser des questions", es:"Qué, quién, dónde…",
g:`Pour une question fermée, on garde souvent le même ordre et on monte la voix : **¿Vives en Túnez?**
## Les mots interrogatifs portent toujours un accent
- **qué** : que, quel. **¿Qué haces?**
- **quién / quiénes** : qui. **¿Quién es?**
- **dónde / adónde** : où / vers où. **¿Adónde vas?**
- **cuándo** : quand. **cómo** : comment.
- **por qué** : pourquoi. On répond avec **porque**, en un mot et sans accent.
- **cuánto, cuánta, cuántos, cuántas** : combien, qui s'accorde. **¿Cuántas hermanas tienes?**
- **cuál / cuáles** : lequel, quel. **¿Cuál es tu color favorito?**
## La préposition passe devant
**¿Con quién vives?** (avec qui), **¿De dónde eres?** (d'où), **¿Para qué?** (pour quoi faire)`,
k:"Devant le verbe ser, « quel est… » se dit ¿Cuál es…? : ¿Cuál es tu número?",
v:`qué|quoi, que, quel|¿Qué quieres?
quién|qui|¿Quién es ella?
dónde|où|¿Dónde está Ana?
cuándo|quand|¿Cuándo vienes?
por qué|pourquoi|¿Por qué estudias español?
porque|parce que|Porque me gusta.
cuánto|combien|¿Cuánto cuesta?
cuál|lequel, quel|¿Cuál es tu favorito?
la pregunta|la question|Tengo una pregunta.
la respuesta|la réponse|La respuesta es fácil.
preguntar|demander (poser une question)|Pregunto a la profesora.
responder|répondre|Respondes muy bien.`,
d:`Periodista: Perdona, ¿puedo hacer unas preguntas?|Excuse-moi, je peux poser quelques questions ?
Yasmine: Sí, claro.|Oui, bien sûr.
Periodista: ¿Por qué estudias español?|Pourquoi étudies-tu l'espagnol ?
Yasmine: Porque quiero trabajar en España.|Parce que je veux travailler en Espagne.
Periodista: ¿Con quién vives aquí?|Avec qui vis-tu ici ?
Yasmine: Vivo con Ana. Es mi compañera de piso.|Je vis avec Ana. C'est ma colocataire.
Periodista: ¿Y cuál es tu lugar favorito?|Et quel est ton endroit préféré ?
Yasmine: ¡La plaza de España!|La place d'Espagne !`,
q:[["m","¿___ estudias español? — Porque me gusta.","Por qué",["Porque","Qué","Cuál"],"La question s'écrit en deux mots avec accent."],
["f","¿___ hermanas tienes?","Cuántas","combien (féminin pluriel)","Cuánto s'accorde avec hermanas."],
["m","¿___ es tu número?","Cuál",["Qué","Quién"],"Quel est… → ¿Cuál es…?"],
["m","« Avec qui vis-tu ? »","¿Con quién vives?",["¿Quién vives con?","¿Con qué vives?"],"La préposition se place toujours devant."],
["f","¿___ está la estación?","Dónde","où","Lieu fixe → dónde."],
["o","¿Adónde vas esta tarde?","Où vas-tu cet après-midi ?"]],
sp:"Imagine que tu interviewes ta chanteuse ou ton acteur préféré : pose 6 questions avec 6 mots interrogatifs différents.",
wr:"Écris 6 questions pour mieux connaître un nouvel ami, puis réponds-y toi-même."},

{t:"Dire non", es:"No, nunca, tampoco",
g:`## Une seule négation : no
**No** se place juste devant le verbe, et c'est tout : **No hablo inglés.**
Pour répondre : **No, no hablo inglés.**
## La double négation
Quand le mot négatif suit le verbe, on garde **no** :
- **No como nunca carne** ou **Nunca como carne** : je ne mange jamais de viande.
- **No hay nadie** : il n'y a personne.
- **No quiero nada** : je ne veux rien.
- **No tengo ningún libro**, **ninguna idea** : je n'ai aucun livre, aucune idée.
Devant le verbe, plus besoin de no : **Nadie habla.**
## Moi aussi, moi non plus
- **Yo también** : moi aussi. **Yo tampoco** : moi non plus.
- Avec me gusta : **A mí también**, **a mí tampoco**.`,
k:"« Je ne… plus » se dit ya no : Ya no vivo en París.",
v:`nunca|jamais|Nunca bebo café.
nada|rien|No quiero nada.
nadie|personne|No hay nadie en casa.
también|aussi|Yo también estudio.
tampoco|non plus|Yo tampoco bailo.
ya no|ne… plus|Ya no trabajo aquí.
todavía no|pas encore|Todavía no hablo bien.
claro que sí|bien sûr que oui|¡Claro que sí!
lo siento|je suis désolée|Lo siento, no puedo.
no sé|je ne sais pas|No sé dónde está.
no entiendo|je ne comprends pas|Perdón, no entiendo.`,
d:`Ana: ¿Quieres café, Yasmine?|Tu veux du café, Yasmine ?
Yasmine: No, gracias. No bebo nunca café.|Non merci. Je ne bois jamais de café.
Ana: Yo tampoco bebo café por la noche. ¿Quieres algo de comer?|Moi non plus, je ne bois pas de café le soir. Tu veux manger quelque chose ?
Yasmine: No, no quiero nada, gracias. ¿Hay alguien en el salón?|Non, je ne veux rien, merci. Il y a quelqu'un dans le salon ?
Ana: No, no hay nadie. ¿Vemos una película?|Non, il n'y a personne. On regarde un film ?
Yasmine: ¡Claro que sí!|Bien sûr que oui !`,
q:[["m","« Je ne parle pas anglais »","No hablo inglés.",["Hablo no inglés.","No hablo pas inglés."],"No devant le verbe, rien après."],
["f","No hay ___ en la calle.","nadie","personne","nadie = personne"],
["m","— No bailo. — Yo ___.","tampoco",["también","nunca"],"Moi non plus = yo tampoco."],
["m","Quelle phrase est correcte ?","Nunca como carne.",["Nunca no como carne.","Como nunca no carne."],"Avec nunca devant le verbe, on supprime no."],
["f","No quiero ___, gracias.","nada","rien","nada = rien"],
["o","Ya no vivo en París","Je n'habite plus à Paris"]],
sp:"Dis 5 choses que tu ne fais jamais et 2 choses que tu ne fais plus.",
wr:"Écris 6 phrases négatives sur toi avec no, nunca, nada, nadie, ya no, tampoco."},

{t:"Les adjectifs, les couleurs, les vêtements", es:"Colores y ropa",
g:`## L'accord
- **-o** : quatre formes. **rojo, roja, rojos, rojas**
- **-e** ou consonne : deux formes. **verde, verdes ; azul, azules**
## La place
L'adjectif suit presque toujours le nom : **una camisa blanca**, **un coche rápido**.
Quelques-uns changent de forme devant un nom masculin : **un buen amigo**, **un mal día**. Et **grande** devient **gran** (avec le sens de « grand, important ») : **una gran ciudad**.
## Muy ou mucho ?
- **muy** + adjectif ou adverbe : **muy bonito**, **muy bien**
- **mucho** + nom, accordé : **mucha ropa**, **muchos zapatos**
- verbe + **mucho** : **Trabajo mucho.**
## Porter un vêtement
**Llevo un vestido azul** : je porte une robe bleue.`,
k:"Muy et mucho ne se suivent jamais : « muy mucho » n'existe pas. On dit muchísimo.",
v:`rojo|rouge|Llevo una falda roja.
azul|bleu|El cielo es azul.
verde|vert|Tengo unos zapatos verdes.
amarillo|jaune|El sol es amarillo.
blanco|blanc|Una casa blanca.
negro|noir|Un gato negro.
la camisa|la chemise|La camisa es blanca.
la camiseta|le tee-shirt|Compro una camiseta.
los pantalones|le pantalon|Llevo pantalones negros.
la falda|la jupe|La falda es corta.
el vestido|la robe|Un vestido azul.
los zapatos|les chaussures|Los zapatos son nuevos.
el abrigo|le manteau|En invierno llevo un abrigo.
bonito|joli|¡Qué bonito!`,
d:`Ana: ¿Qué llevas a la fiesta?|Tu portes quoi à la fête ?
Yasmine: Un vestido verde y unos zapatos blancos.|Une robe verte et des chaussures blanches.
Ana: ¡Qué bonito! Yo llevo una falda negra y una camisa roja.|Que c'est joli ! Moi, je porte une jupe noire et une chemise rouge.
Yasmine: Tienes mucha ropa, Ana.|Tu as beaucoup de vêtements, Ana.
Ana: Sí, ¡el armario es muy pequeño para mí!|Oui, l'armoire est très petite pour moi !`,
q:[["f","una camisa ___ (blanc)","blanca","","Accord au féminin."],
["f","unos zapatos ___ (vert)","verdes","","-e → -es au pluriel"],
["m","Tengo ___ ropa.","mucha",["muy","mucho"],"Devant un nom : mucho accordé."],
["m","La casa es ___ bonita.","muy",["mucha","mucho"],"Devant un adjectif : muy."],
["m","« Une robe bleue »","un vestido azul",["un azul vestido","una vestida azul"],"L'adjectif suit le nom ; vestido est masculin."],
["o","Llevo unos pantalones negros y una camiseta roja","Je porte un pantalon noir et un tee-shirt rouge"]],
sp:"Décris ce que tu portes aujourd'hui : vêtements et couleurs. Puis décris la tenue d'une autre personne.",
wr:"Décris ta tenue préférée pour une fête et ta tenue de tous les jours (6 phrases)."},

{t:"Décrire une personne", es:"¿Cómo es? ¿Cómo está?",
g:`On réunit ici ser, estar, tener et llevar.
## Le physique
- **Es** alto, baja, joven, mayor, delgado, moreno, rubia…
- **Tiene** los ojos verdes, el pelo largo : l'espagnol emploie l'article, comme le français « elle a les yeux verts ».
- **Lleva** gafas, barba, una chaqueta.
## Le caractère
**Es** simpático, tímida, trabajador, divertida, amable, serio.
Pour nuancer : **un poco** (un peu), **bastante** (assez), **muy** (très), **demasiado** (trop).
## L'humeur du moment
**Está** contento, enfadada, preocupado.
**Ana es divertida, pero hoy está seria** : Ana est drôle, mais aujourd'hui elle est sérieuse.`,
k:"Moreno veut dire brun de cheveux ou mat de peau. Rubio = blond. Pelirrojo = roux.",
v:`el pelo|les cheveux|Tiene el pelo largo.
los ojos|les yeux|Tiene los ojos negros.
las gafas|les lunettes|Mi padre lleva gafas.
joven|jeune|Es muy joven.
moreno|brun|Diego es moreno.
rubio|blond|Marie es rubia.
delgado|mince|Es alto y delgado.
divertido|drôle, amusant|Ana es muy divertida.
tímido|timide|Omar es un poco tímido.
trabajador|travailleur|Yasmine es trabajadora.
amable|gentil, aimable|Eres muy amable.
enfadado|fâché|¿Estás enfadada?`,
d:`Marie: ¿Quién es ese chico moreno?|Qui est ce garçon brun ?
Yasmine: ¿El chico alto con gafas? Es Diego.|Le grand garçon avec des lunettes ? C'est Diego.
Marie: ¿Y cómo es?|Et il est comment ?
Yasmine: Es muy divertido y bastante trabajador.|Il est très drôle et assez travailleur.
Marie: Hoy está un poco serio, ¿no?|Aujourd'hui, il est un peu sérieux, non ?
Yasmine: Sí, está preocupado por su examen.|Oui, il est inquiet pour son examen.`,
q:[["m","Marie ___ los ojos azules.","tiene",["es","está"],"Avoir les yeux bleus → tener."],
["m","Mi padre ___ gafas.","lleva",["es","está"],"Porter → llevar."],
["m","Ana ___ divertida (c'est son caractère).","es",["está","tiene"],"Caractère → ser."],
["m","Hoy Diego ___ enfadado.","está",["es","tiene"],"Humeur du moment → estar."],
["f","Yasmine es muy ___ (travailleuse).","trabajadora","","trabajador → trabajadora"],
["o","Tiene el pelo largo y los ojos negros","Elle a les cheveux longs et les yeux noirs"]],
sp:"Décris ta meilleure amie ou ton meilleur ami : physique, caractère, vêtements habituels.",
wr:"Fais le portrait d'une célébrité sans dire son nom (7 phrases). Fais-le deviner à une amie."}
],
read:{t:"Mi compañera de piso",x:`Mi compañera de piso se llama Ana. Tiene veinticuatro años y es de Granada. Es baja y morena, tiene el pelo corto y lleva gafas rojas. Ana es muy divertida y nunca está enfadada. Es abogada y trabaja mucho, pero los fines de semana ya no trabaja: baila, cocina y compra ropa. Siempre lleva colores alegres: hoy lleva una falda amarilla y una camiseta azul. No come carne y tampoco come pescado. ¿Por qué? Porque es vegetariana. ¡Yo cocino para ella un cuscús de verduras buenísimo!`,
q:[["¿De qué color son las gafas de Ana?","Rojas",["Azules","Amarillas"]],["¿Qué no come Ana?","Ni carne ni pescado",["Verduras","Cuscús"]],["¿Cómo es Ana?","Divertida",["Tímida","Seria"]]]},
ear:["Tiene el pelo largo y lleva gafas.","No quiero nada, gracias."],
write:"Décris une personne importante pour toi (8 phrases) : physique, caractère, vêtements, ce qu'elle ne fait jamais, et pourquoi tu l'aimes.",
speak:"Réponds à voix haute : ¿Cómo es tu mejor amiga? ¿Qué ropa llevas hoy? ¿Qué no comes nunca? ¿Por qué estudias español?",
model:"Mi mejor amiga se llama Inés. Es alta y morena. Tiene los ojos verdes y el pelo largo. Es muy divertida, pero un poco tímida. Siempre lleva vaqueros y camisetas blancas. Nunca llega tarde. No come carne. Es mi mejor amiga porque siempre me escucha."
},{
n:5, lv:"A1", t:"En ville", es:"En la ciudad",
lessons:[
{t:"Les possessifs", es:"Mi, tu, su, nuestro",
g:`Devant le nom, le possessif s'accorde avec **ce qu'on possède**.
- **mi, tu, su** ont seulement un pluriel : **mis, tus, sus**
- **nuestro** et **vuestro** s'accordent aussi en genre : **nuestra casa, nuestros amigos**
## Su a plusieurs sens
**su libro** peut vouloir dire son livre, leur livre ou votre livre (usted). Pour clarifier : **el libro de ella**, **el libro de Ana**.
## Après le nom ou seul
**Es mío, es mía** (c'est à moi), **tuyo**, **suyo**, **nuestro** : **¿Este bolígrafo es tuyo? — Sí, es mío.**
**Un amigo mío** : un ami à moi.`,
tb:[[["","Un objet","Plusieurs"],["mon, ma, mes","mi","mis"],["ton, ta, tes","tu","tus"],["son, sa, ses, leur, votre","su","sus"],["notre, nos","nuestro / nuestra","nuestros / nuestras"],["votre, vos (vosotros)","vuestro / vuestra","vuestros / vuestras"]]],
k:"Tu (ton) sans accent, tú (toi, tu) avec accent : Tú tienes tu libro.",
v:`el amigo|l'ami|Mi amigo Omar.
la amiga|l'amie|Mis amigas son simpáticas.
el compañero|le camarade, le collègue|Mi compañero de clase.
el vecino|le voisin|Nuestro vecino es mayor.
el móvil|le téléphone portable|¿Dónde está mi móvil?
las llaves|les clés|Tus llaves están aquí.
el coche|la voiture|Su coche es rojo.
la bici|le vélo|Voy en bici.
mío|à moi, le mien|El libro es mío.
tuyo|à toi, le tien|¿Es tuyo?
perder|perdre|Siempre pierdo las llaves.
buscar|chercher|Busco mi móvil.`,
d:`Yasmine: Ana, ¿dónde están mis llaves?|Ana, où sont mes clés ?
Ana: ¿Tus llaves? Están en nuestra mesa, en la cocina.|Tes clés ? Elles sont sur notre table, dans la cuisine.
Yasmine: Gracias. ¿Y este móvil es tuyo?|Merci. Et ce portable, il est à toi ?
Ana: No, no es mío. Es de Omar. Siempre pierde sus cosas.|Non, il n'est pas à moi. Il est à Omar. Il perd toujours ses affaires.
Yasmine: ¡Es verdad! Voy a su casa ahora.|C'est vrai ! Je vais chez lui maintenant.`,
q:[["f","___ hermanas viven en Túnez. (mes)","Mis","","Pluriel → mis."],
["f","___ casa es blanca. (notre)","Nuestra","","Casa est féminin → nuestra."],
["m","El coche de mis padres = ___ coche","su",["sus","nuestro","mi"],"Leur = su (un seul coche)."],
["m","¿Es tuyo? — Sí, es ___.","mío",["mi","mis","me"],"Seul après ser : mío."],
["m","Quelle phrase est bien écrite ?","Tú tienes tu libro.",["Tu tienes tú libro.","Tú tienes tú libro."],"Tú pronom, tu possessif."],
["o","Nuestros vecinos son muy amables","Nos voisins sont très gentils"]],
sp:"Montre 5 objets autour de toi et dis à qui ils sont : mi móvil, el libro de mi hermana, es mío…",
wr:"Présente ta famille et tes amis avec au moins 6 possessifs différents."},

{t:"Les démonstratifs, faire les magasins", es:"Este, ese, aquel",
g:`L'espagnol distingue trois distances.
- **este, esta, estos, estas** : ici, près de moi. **Esta camisa.**
- **ese, esa, esos, esas** : là, près de toi. **Ese bolso.**
- **aquel, aquella, aquellos, aquellas** : là-bas, loin de nous deux. **Aquella casa.**
Pour une chose qu'on ne nomme pas : **esto**, **eso**, **aquello**. **¿Qué es esto?**
## Au magasin
- **¿Cuánto cuesta este vestido? ¿Cuánto cuestan estos zapatos?**
- **Cuesta treinta euros. Cuestan…**
- **¿Puedo probarme esta falda?** : je peux essayer cette jupe ?
- **¿Tiene una talla más grande?** : vous avez une taille plus grande ?
- **Me lo llevo** : je le prends. **Es caro / barato.**`,
tb:[[["","Ici","Là","Là-bas"],["masc. sing.","este","ese","aquel"],["fém. sing.","esta","esa","aquella"],["masc. plur.","estos","esos","aquellos"],["fém. plur.","estas","esas","aquellas"]]],
k:"Este/esta ne prend pas d'accent ; está (il est) en prend un : Esta chica está aquí.",
v:`la tienda|le magasin|La tienda está abierta.
caro|cher|Este abrigo es muy caro.
barato|bon marché|Es bueno y barato.
la talla|la taille (vêtement)|¿Qué talla tienes?
el precio|le prix|¿Cuál es el precio?
costar|coûter|¿Cuánto cuesta?
probarse|essayer (un vêtement)|¿Puedo probarme esto?
pagar|payer|Pago con tarjeta.
la tarjeta|la carte|¿Aceptan tarjeta?
en efectivo|en espèces|Pago en efectivo.
el bolso|le sac à main|Ese bolso es bonito.
las rebajas|les soldes|En enero hay rebajas.`,
d:`Yasmine: Hola, ¿cuánto cuesta esta camiseta?|Bonjour, combien coûte ce tee-shirt ?
Dependiente: Quince euros. Esa es muy bonita.|Quinze euros. Il est très joli, celui-là.
Yasmine: ¿Y aquellos zapatos?|Et ces chaussures là-bas ?
Dependiente: Aquellos cuestan cuarenta euros.|Celles-là coûtent quarante euros.
Yasmine: Son un poco caros. ¿Puedo probarme la camiseta?|Elles sont un peu chères. Je peux essayer le tee-shirt ?
Dependiente: Claro. ¿Qué talla tiene?|Bien sûr. Quelle taille faites-vous ?
Yasmine: La mediana. Perfecto, me la llevo.|La moyenne. Parfait, je le prends.`,
q:[["m","___ libro (dans ma main)","este",["ese","aquel"],"Près de moi → este."],
["f","¿Cuánto ___ estos zapatos?","cuestan","coûter","Pluriel → cuestan."],
["m","___ casa (là-bas, au loin)","aquella",["esta","aquel","esa"],"Loin, féminin → aquella."],
["m","« Qu'est-ce que c'est que ça ? »","¿Qué es esto?",["¿Qué es este?","¿Qué está esto?"],"Chose non nommée → esto."],
["m","Contraire de caro :","barato",["grande","nuevo"],"barato = bon marché"],
["o","¿Puedo probarme esta falda?","Est-ce que je peux essayer cette jupe ?"]],
sp:"Joue une scène au magasin : demande le prix, essaie, demande une autre taille, paie.",
wr:"Écris un dialogue de 8 répliques entre toi et un vendeur."},

{t:"Le corps et la santé", es:"Me duele la cabeza",
g:`## Dire où l'on a mal
On emploie **me duele** + singulier, **me duelen** + pluriel :
- **Me duele la cabeza** : j'ai mal à la tête.
- **Me duelen los pies** : j'ai mal aux pieds.
- **¿Qué te duele?** : où as-tu mal ?
C'est la partie du corps qui est le sujet : « la tête me fait mal ».
## Les autres symptômes, avec tener
**Tengo fiebre, tengo tos, tengo gripe, tengo dolor de estómago.**
## Donner un conseil simple
- **Tienes que descansar** : tu dois te reposer.
- **Hay que beber agua** : il faut boire de l'eau.`,
k:"Estoy constipada veut dire « je suis enrhumée ». Un faux ami célèbre !",
v:`la cabeza|la tête|Me duele la cabeza.
el estómago|l'estomac|Me duele el estómago.
la espalda|le dos|Me duele la espalda.
la garganta|la gorge|Me duele la garganta.
la pierna|la jambe|Me duelen las piernas.
el brazo|le bras|Me duele el brazo.
el pie|le pied|Me duelen los pies.
la fiebre|la fièvre|Tengo fiebre.
la tos|la toux|Tengo mucha tos.
la farmacia|la pharmacie|La farmacia está cerrada.
descansar|se reposer|Tienes que descansar.
la cita|le rendez-vous|Tengo cita con el médico.`,
d:`Médica: Buenos días, Omar. ¿Qué te pasa?|Bonjour Omar. Qu'est-ce qui t'arrive ?
Omar: Me duele la garganta y tengo tos.|J'ai mal à la gorge et je tousse.
Médica: ¿Tienes fiebre?|Tu as de la fièvre ?
Omar: Sí, un poco. Y me duelen las piernas.|Oui, un peu. Et j'ai mal aux jambes.
Médica: Es una gripe. Tienes que descansar y beber mucha agua.|C'est une grippe. Tu dois te reposer et boire beaucoup d'eau.
Omar: ¿Puedo ir a clase?|Je peux aller en cours ?
Médica: No, tres días en casa.|Non, trois jours à la maison.`,
q:[["m","Me ___ la cabeza.","duele",["duelo","duelen","dolor"],"Une chose → duele."],
["m","Me ___ los pies.","duelen",["duele","duelo"],"Plusieurs choses → duelen."],
["f","___ fiebre y tos. (j'ai)","Tengo","","Symptôme → tener."],
["m","« Estoy constipada » veut dire…","je suis enrhumée",["je suis constipée","je suis fatiguée"],"Faux ami."],
["f","Hay ___ beber agua.","que","il faut","hay que = il faut"],
["o","Tienes que descansar tres días","Tu dois te reposer trois jours"]],
sp:"Tu es chez le médecin : explique trois symptômes et pose une question.",
wr:"Écris un message à ton professeur : tu es malade, dis ce que tu as et excuse-toi."},

{t:"Commander au café et au restaurant", es:"¿Qué van a tomar?",
g:`## Les formules utiles
- **Quiero…**, plus poli : **Quería…** ou **Me pone…, por favor** (en Espagne)
- **Para mí, una ensalada** : pour moi, une salade.
- **De primero… de segundo… de postre…** : en entrée, en plat, en dessert.
- **¿Qué lleva este plato?** : qu'y a-t-il dans ce plat ?
- **Sin cebolla** (sans oignon), **con queso** (avec du fromage)
- **La cuenta, por favor** : l'addition, s'il vous plaît.
## Si tu ne manges pas de tout
**No como cerdo** (porc), **soy vegetariana**, **soy alérgica a los frutos secos** (fruits à coque), **¿Lleva alcohol?**
## Usted et ustedes
Le serveur te vouvoie souvent : **¿Qué va a tomar?** (à une personne), **¿Qué van a tomar?** (à plusieurs).`,
k:"Tomar est un verbe passe-partout : tomar un café, tomar el autobús, tomar una ducha.",
v:`el camarero|le serveur|¡Camarero, por favor!
la carta|le menu, la carte|¿Me trae la carta?
la cuenta|l'addition|La cuenta, por favor.
el primer plato|l'entrée, le premier plat|De primer plato, sopa.
el postre|le dessert|De postre, fruta.
la ensalada|la salade|Una ensalada sin cebolla.
la sopa|la soupe|La sopa está caliente.
la tortilla|l'omelette espagnole|Una tortilla de patatas.
el zumo|le jus|Un zumo de naranja.
el helado|la glace|Quiero un helado.
tomar|prendre, boire|¿Qué quieres tomar?
rico|délicieux, bon|¡Qué rico!`,
d:`Camarero: Buenas tardes. ¿Qué van a tomar?|Bonjour. Que prendrez-vous ?
Yasmine: Para mí, una ensalada sin jamón, por favor.|Pour moi, une salade sans jambon, s'il vous plaît.
Ana: Yo quiero una tortilla de patatas.|Moi, je veux une omelette aux pommes de terre.
Camarero: ¿Y para beber?|Et à boire ?
Yasmine: Un zumo de naranja y una botella de agua.|Un jus d'orange et une bouteille d'eau.
Camarero: Muy bien. ¿Quieren postre?|Très bien. Voulez-vous un dessert ?
Ana: Sí, dos helados. Y la cuenta, por favor.|Oui, deux glaces. Et l'addition, s'il vous plaît.`,
q:[["f","La ___, por favor. (l'addition)","cuenta","","la cuenta = l'addition"],
["m","« Sans oignon »","sin cebolla",["con cebolla","no cebolla"],"sin = sans, con = avec"],
["m","Que veut dire « ¿Qué lleva este plato? » ?","Qu'y a-t-il dans ce plat ?",["Qui apporte ce plat ?","Combien coûte ce plat ?"],"Llevar = contenir, ici."],
["m","Pour commander poliment :","Quería un café, por favor.",["Dame café.","Quieres un café."],"Quería est plus doux que quiero."],
["f","De ___, un helado. (en dessert)","postre","","el postre = le dessert"],
["o","Para mí una tortilla y un zumo de naranja","Pour moi une omelette et un jus d'orange"]],
sp:"Commande un repas complet : entrée, plat, dessert, boisson, puis demande l'addition.",
wr:"Écris le dialogue complet d'un repas au restaurant à deux (10 répliques)."}
],
read:{t:"Un sábado en el centro",x:`El sábado por la mañana, Yasmine y Omar van al centro de Sevilla. Primero entran en una tienda de ropa. Omar busca un abrigo, pero los abrigos cuestan más de cien euros: son demasiado caros. Yasmine compra unas gafas de sol baratas. A las dos tienen hambre y van a un restaurante pequeño al lado de la catedral. Yasmine toma una sopa y pescado; no quiere carne. Omar come una tortilla y, de postre, un helado de limón. La cuenta es de veintiocho euros. Por la tarde, a Omar le duelen los pies. «¡Tengo que descansar!», dice. Vuelven a casa en autobús.`,
q:[["¿Por qué Omar no compra el abrigo?","Porque es muy caro",["Porque es feo","Porque no hay su talla"]],["¿Qué come Yasmine?","Sopa y pescado",["Tortilla y helado","Carne"]],["¿Qué le duele a Omar?","Los pies",["La cabeza","El estómago"]]]},
ear:["Me duele la cabeza y tengo fiebre.","¿Cuánto cuestan estos zapatos?"],
write:"Raconte (au présent) un samedi en ville : un achat, un repas au restaurant et un petit problème de santé (10 phrases).",
speak:"Joue les deux scènes : commande un repas complet, puis achète un vêtement en demandant prix et taille.",
model:"El sábado voy al centro con mi hermana. En una tienda compro este vestido azul. Cuesta veinte euros; no es caro. Mi hermana busca unos zapatos, pero no hay su talla. A la una comemos en un restaurante. De primero tomo una ensalada y de segundo, pescado. Mi hermana quiere una tortilla. La cuenta es de treinta euros. Después me duele el estómago. Tengo que descansar en nuestra casa."
});
