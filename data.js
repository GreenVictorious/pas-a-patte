// Contenu éducatif : objectifs, races, exercices, conseils.
// Un exercice a 1 à 3 niveaux ; la clé "poing-2" désigne le niveau 2 de "poing".

const GOALS = {
  saute:     { n: "Saute sur les gens", d: "À l'arrivée, sur les invités, dans la rue", q: ["sauts-1", "regard-1", "sauts-2", "sauts-3"] },
  tire:      { n: "Tire en laisse", d: "La balade ressemble à un bras de fer", q: ["regard-1", "laisse-1", "laisse-2", "demitour-1", "laisse-3"] },
  excite:    { n: "Ne se pose jamais", d: "Monte vite en pression, redescend mal", q: ["jeu-1", "cherche-1", "jeu-2", "calme-2", "jeu-3"] },
  aboie:     { n: "Aboie pour tout", d: "Sonnette, fenêtre, bruits du couloir", q: ["merci-1", "sonnette-1", "merci-2", "sonnette-2", "sonnette-3"] },
  chiens:    { n: "Explose devant les chiens", d: "Aboie ou tire dès qu'il en voit un", q: ["regard-1", "chiens-1", "demitour-1", "chiens-2", "demitour-2", "chiens-3"] },
  rappel:    { n: "Ne revient pas", d: "N'entend plus rien dès qu'il est lâché", q: ["regard-1", "rappel-1", "demitour-1", "rappel-2", "rappel-3"] },
  poursuit:  { n: "Poursuit ce qui bouge", d: "Vélos, joggeurs, chats, gibier", q: ["regard-1", "poursuite-1", "demitour-1", "poursuite-2", "rappel-1", "poursuite-3"] },
  mange:     { n: "Vole ou avale tout", d: "Sur la table, dans la rue, dans les mains", q: ["echange-1", "trottoir-1", "echange-2", "trottoir-2"] },
  mordille:  { n: "Mordille", d: "Mains, manches, bas de pantalon", q: ["mordille-1", "jeu-1", "mordille-2", "jeu-2"] },
  portes:    { n: "Fonce aux portes", d: "Maison, voiture, portail", q: ["portes-1", "portes-2", "portes-3"] },
};

// Le tronc commun : ce sont ces exercices qui font baisser l'impulsivité.
const CORE = ["marqueur-1", "poing-1", "gamelle-1", "poing-2", "gamelle-2", "portes-1", "poing-3", "gamelle-3"];
const CALM = ["calme-1", "tapis-1", "cherche-1", "tapis-2", "calme-2", "tapis-3"];
const FILL = ["regard-1", "cherche-1", "laisse-1", "rappel-1", "jeu-1", "regard-2", "laisse-2", "rappel-2", "jeu-2", "portes-2"];
const NEEDS = { "sonnette-2": "tapis-1", "trottoir-2": "poing-2" };

const TYPES = {
  berger:    { n: "Chien de berger", ears: "up", f: ["poursuite-1", "calme-2"], t: "Il a été {sélectionné/sélectionnée} pour réagir au moindre mouvement. Il apprend très vite, y compris à s'agiter : apprends-lui le repos autant que le travail." },
  retriever: { n: "Retriever, chien d'eau", ears: "down", f: ["jeu-1", "echange-1"], t: "Il aime porter et partager, et les gens l'enthousiasment. Un jouet à garder en bouche l'aide souvent à rester au sol." },
  arret:     { n: "Chien d'arrêt, spaniel", ears: "down", f: ["cherche-1", "rappel-1"], t: "Il a besoin de courir et de chercher. Quelques minutes de flair avant la séance {le/la} rendent bien plus disponible." },
  courant:   { n: "Chien courant, chien de piste", ears: "down", f: ["cherche-1", "rappel-1"], t: "Son nez passe avant ses oreilles. Paie-{le/la} avec des odeurs : « tu me regardes, puis tu vas renifler » marche mieux qu'une croquette." },
  terrier:   { n: "Terrier", ears: "half", f: ["jeu-1", "jeu-2"], t: "Il démarre au quart de tour et ne lâche pas l'affaire. Des séances très courtes et beaucoup de jeu avec des règles claires." },
  bully:     { n: "Type bull et staff", ears: "half", f: ["jeu-1", "sauts-1"], t: "Très proche des humains et {débordant/débordante} de joie. L'excitation des retrouvailles est souvent son point sensible : salue-{le/la} doucement." },
  molosse:   { n: "Molosse, chien de garde", ears: "down", f: ["laisse-1", "merci-1"], t: "Il réfléchit avant d'agir et pèse lourd au bout d'une laisse. Travaille la marche tôt, sans jamais entrer dans le rapport de force." },
  nordique:  { n: "Nordique, spitz, primitif", ears: "up", f: ["laisse-1", "rappel-1"], t: "Tirer et partir loin sont dans son bagage. Garde une longe hors des lieux clos, même quand le rappel progresse." },
  levrier:   { n: "Lévrier", ears: "half", f: ["poursuite-1", "rappel-1"], t: "Calme à la maison, fusée dehors : tout passe par la vue. Ne {le/la} lâche que dans un lieu clos." },
  compagnie: { n: "Petit chien de compagnie", ears: "down", f: ["merci-1", "sauts-1"], t: "On lui passe souvent ce qu'on refuserait à un grand chien. Mêmes règles pour tous, et respecte-{le/la} quand il ne veut pas être {porté/portée}." },
  caniche:   { n: "Caniche et cousins", ears: "down", f: ["calme-2", "jeu-1"], t: "Très {fin observateur/fine observatrice}, il anticipe tout. Varie l'ordre des exercices et récompense surtout les moments calmes." },
};

// nom | type | taille (p, m, g) | b = nez court
const BREEDS = `Akita Inu|nordique|g
American Bully|bully|m|b
American Staffordshire Terrier (Amstaff)|bully|m
Barbet|retriever|m
Barzoï|levrier|g
Basenji|nordique|m
Basset Hound|courant|m
Beagle|courant|m
Beauceron|berger|g
Berger allemand|berger|g
Berger américain miniature|berger|m
Berger australien|berger|m
Berger belge groenendael|berger|g
Berger belge malinois|berger|g
Berger belge tervueren|berger|g
Berger blanc suisse|berger|g
Berger de Brie (Briard)|berger|g
Berger des Pyrénées|berger|m
Berger des Shetland|berger|p
Berger hollandais|berger|g
Bichon frisé|compagnie|p
Bichon havanais|compagnie|p
Bichon maltais|compagnie|p
Border Collie|berger|m
Border Terrier|terrier|p
Boston Terrier|bully|p|b
Bouledogue français|bully|p|b
Bouvier bernois|molosse|g
Bouvier des Flandres|berger|g
Boxer|molosse|g|b
Braque allemand|arret|g
Braque de Weimar|arret|g
Braque français|arret|g
Braque hongrois (Vizsla)|arret|g
Bull Terrier|bully|m
Bulldog anglais|bully|m|b
Cairn Terrier|terrier|p
Cane Corso|molosse|g
Caniche nain ou toy|caniche|p
Caniche moyen|caniche|m
Caniche royal|caniche|g
Carlin|compagnie|p|b
Cavalier King Charles|compagnie|p|b
Chien d'eau portugais|retriever|m
Chien-loup tchécoslovaque|nordique|g
Chihuahua|compagnie|p
Chow-chow|nordique|m|b
Cocker américain|arret|p
Cocker anglais|arret|m
Colley|berger|g
Coton de Tuléar|compagnie|p
Dalmatien|courant|g
Dobermann|molosse|g
Dogue allemand|molosse|g
Dogue argentin|molosse|g
Dogue de Bordeaux|molosse|g|b
Épagneul breton|arret|m
Épagneul français|arret|g
Eurasier|nordique|m
Fox Terrier|terrier|p
Galgo|levrier|g
Golden Retriever|retriever|g
Goldendoodle, Labradoodle|caniche|g
Greyhound|levrier|g
Griffon bleu de Gascogne|courant|m
Griffon Korthals|arret|g
Husky sibérien|nordique|g
Jack Russell Terrier|terrier|p
Jagdterrier|terrier|p
Kelpie australien|berger|m
Labrador|retriever|g
Lagotto romagnolo|retriever|m
Leonberg|molosse|g
Lhassa Apso|compagnie|p|b
Malamute de l'Alaska|nordique|g
Mastiff|molosse|g|b
Montagne des Pyrénées (Patou)|molosse|g
Parson Russell Terrier|terrier|p
Pékinois|compagnie|p|b
Petit lévrier italien|levrier|p
Pinscher nain|terrier|p
Podenco|levrier|g
Pointer|arret|g
Rhodesian Ridgeback|courant|g
Rottweiler|molosse|g
Saint-Bernard|molosse|g
Saluki|levrier|g
Samoyède|nordique|g
Schnauzer géant|molosse|g
Schnauzer moyen|terrier|m
Schnauzer nain|terrier|p
Setter anglais|arret|g
Setter irlandais|arret|g
Shar-Pei|molosse|m|b
Shiba Inu|nordique|p
Shih Tzu|compagnie|p|b
Spitz allemand (Loulou de Poméranie)|nordique|p
Springer anglais|arret|m
Staffordshire Bull Terrier (Staffie)|bully|m
Teckel|courant|p
Terre-Neuve|molosse|g
Welsh Corgi|berger|p
West Highland White Terrier (Westie)|terrier|p
Whippet|levrier|m
Yorkshire Terrier|terrier|p`.split("\n").map(l => { const [n, t, s, b] = l.split("|"); return { n, t, s, b: !!b }; });

// Chaque exercice : n nom, w en une phrase, p pourquoi on le fait, m matériel, e erreurs fréquentes,
// v à quoi il sert au quotidien, c si ça coince, l niveaux (g but, r rythme, s étapes « geste | explication »).
const EX = {
  marqueur: { n: "Le mot magique", w: "Apprendre à ton chien que « Oui ! » veut dire : c'est exactement ça, ta récompense arrive.",
    p: ["Un chien relie la récompense à ce qu'~il fait à cet instant précis. Le temps de sortir une friandise, ~il a déjà bougé, tourné la tête ou aboyé : ~il ne sait plus ce que tu as aimé.", "« Oui ! » fonctionne comme une photo. Tu le dis pile au bon moment, et la friandise peut arriver une seconde ou deux plus tard. Ici, tu ne lui demandes rien : tu donnes simplement sa valeur au mot."],
    m: "15 friandises minuscules, dans ta poche ou une pochette", v: "Tous les autres exercices s'appuient sur ce mot. Toute la famille doit utiliser le même, sur le même ton.",
    e: ["Tendre la friandise en même temps que tu dis « Oui ! » : il regarde ta main et n'entend pas le mot.", "Dire « Oui ! » pour l'appeler ou l'encourager : le mot perd son sens.", "Dire « Oui ! » sans récompenser derrière. Même si tu t'es trompé, donne la friandise."],
    c: "Il s'éloigne ou s'ennuie ? Change de pièce, prends quelque chose de meilleur et n'en fais que cinq.", l: [
    { g: "Il tourne la tête vers toi dès qu'il entend « Oui ! »", r: "10 fois, puis on s'arrête", s: [
      "Installe-toi dans une pièce calme, les friandises déjà prêtes.|Moins ~il y a de distractions, plus il remarque le lien entre le mot et la récompense.",
      "Dis « Oui ! », puis seulement après, donne une friandise.|Garde ta main immobile pendant que tu parles. L'ordre compte : le mot annonce, la friandise suit dans la seconde.",
      "Attends qu'il regarde ailleurs, puis recommence.|Il ne doit pas forcément être {assis/assise} ou te fixer. Fais varier l'attente pour qu'il ne devine pas.",
      "Vers la fin, dis « Oui ! » quand il est {distrait/distraite}.|S'il se retourne aussitôt, c'est gagné : le mot a pris sa valeur."] }] },

  regard: { n: "Regarde-moi", w: "Lui apprendre à revenir vers toi du regard, de {lui/elle}-même.",
    p: ["Un chien impulsif voit, puis fonce. Quand ~il prend l'habitude de te regarder, ~il glisse une pause entre les deux. C'est dans cette pause que tu peux l'aider.", "On ne l'appelle pas : on attend qu'il y pense {tout seul/toute seule}. Un comportement que le chien choisit lui-même revient bien plus souvent qu'un comportement qu'on lui réclame."],
    m: "Friandises", v: "En balade, devant un chien, un vélo ou un visiteur : son premier réflexe devient de te consulter.",
    e: ["Répéter son nom dix fois : il apprend à l'ignorer.", "Te pencher vers {lui/elle} en {le/la} fixant : certains chiens trouvent cela menaçant. Redresse-toi et garde un regard doux.", "Demander un regard trop long dès le début."],
    c: "Il ne quitte pas la friandise des yeux ? Mets-la dans ton dos et attends en silence. Il finit toujours par lever la tête.", l: [
    { g: "8 regards sur 10 sans que tu l'appelles", r: "10 essais", s: [
      "Mets-toi face à {lui/elle}, sans parler ni bouger.|Ton silence lui laisse le temps de chercher la solution. Pour un petit chien, assieds-toi par terre.",
      "Dès que ses yeux croisent les tiens, dis « Oui ! » et récompense.|Même un quart de seconde suffit au début. C'est ce coup d'œil que tu paies.",
      "Lance la friandise à un mètre de toi.|Il doit s'éloigner pour la manger, puis choisir de revenir : cela crée un nouvel essai.",
      "Quand il revient à chaque fois, dis son prénom juste avant qu'il te regarde.|Son prénom prend alors un sens clair : regarde-moi, ~il y a du bon."] },
    { g: "Il te regarde 3 secondes malgré la friandise", r: "8 essais", s: [
      "Tiens une friandise au bout de ton bras tendu, sur le côté.|Il voit ce qu'il veut, mais la solution n'est plus de foncer dessus.",
      "Il la fixe ou saute vers elle : reste immobile, sans rien dire.|Remonte simplement la main s'il peut l'attraper. Le « non » n'est pas utile, il cherche.",
      "Il abandonne et te regarde : « Oui ! ».|Donne une friandise de l'autre main. Il découvre que renoncer à la première en rapporte une.",
      "Attends ensuite une seconde de plus avant de dire « Oui ! ».|Passe de 1 à 2, puis 3 secondes. S'il échoue deux fois, redescends."] },
    { g: "Il répond à son prénom dehors, 8 fois sur 10", r: "5 minutes, 6 à 8 essais", s: [
      "Choisis un endroit dehors, calme et connu, en laisse.|Dehors, tout est plus fort pour {lui/elle} : les odeurs, les bruits. On reprend donc au plus facile.",
      "Laisse-{le/la} d'abord renifler une ou deux minutes.|Un chien qui a pu prendre ses informations est bien plus disponible.",
      "Dis son prénom une seule fois, puis attends.|Il te regarde : « Oui ! », friandise. Il ne réagit pas : fais un petit bruit ou recule d'un pas, sans répéter.",
      "Dis « va » et laisse-{le/la} repartir renifler.|La liberté fait partie de la récompense. Te regarder ne met pas fin au plaisir."] }] },

  poing: { n: "La main fermée", w: "Il découvre que se jeter dessus ne donne rien, et que reculer ouvre la porte.",
    p: ["C'est l'exercice central contre l'impulsivité. D'habitude, son idée est : je veux, donc je fonce. Ici, foncer ne marche plus jamais. Reculer marche à tous les coups.", "Tu ne lui interdis rien et tu ne {le/la} retiens pas : il trouve la solution {seul/seule}. C'est ce qui rend cet autocontrôle solide, car il vient de {lui/elle} et non de ta voix."],
    m: "Friandises simples dans la main fermée, friandises meilleures dans l'autre", v: "Il attend au lieu d'arracher : nourriture qui tombe, assiette sur la table basse, goûter d'un enfant.",
    e: ["Dire « non » ou « attends » : laisse-{le/la} réfléchir en silence.", "Retirer la main quand il insiste : le mouvement l'excite et devient un jeu.", "Lui donner la friandise du poing : récompense toujours avec l'autre main, sinon il apprend à la guetter."],
    c: "Il mord ou gratte ? Mets un gant, garde le poing contre ta jambe, et récompense le moindre recul, même d'un centimètre.", l: [
    { g: "Il recule la tête en moins de 2 secondes", r: "8 essais", s: [
      "Enferme une friandise dans ton poing et présente-le à hauteur de son nez.|Il la sent, mais ne peut pas l'atteindre. Garde la main fixe pour que la règle soit limpide.",
      "Il lèche, pousse, gratte : ne dis rien, ne bouge pas.|Il essaie tout ce qui a déjà marché. C'est normal, et parfois long la première fois.",
      "Il recule la tête, même une demi-seconde : « Oui ! ».|C'est l'instant clé. Il vient de renoncer {tout seul/toute seule}, et c'est précisément ce que tu paies.",
      "Récompense avec l'autre main.|Il comprend que la solution n'est pas de gagner contre le poing, mais de s'en détourner."] },
    { g: "Main ouverte 5 secondes sans qu'il plonge", r: "8 essais", s: [
      "Présente la friandise, main ouverte cette fois.|C'est plus dur : la tentation est visible et accessible. Seul son choix {le/la} retient.",
      "Il avance : referme doucement les doigts. Il recule : rouvre.|Ta main répond à sa place : avancer la ferme, patienter l'ouvre. Aucun mot n'est nécessaire.",
      "Il reste en retrait devant la main ouverte : « Oui ! ».|Au début, une demi-seconde suffit. Récompense de l'autre main.",
      "Allonge : 1 seconde, puis 3, puis 5.|Monte seulement après trois réussites. Trop vite, et il se remet à plonger."] },
    { g: "Friandise au sol, il te regarde quand tu dis « laisse »", r: "6 à 8 essais", s: [
      "Pose une friandise au sol, la main prête à la couvrir.|Pour un chien, ce qui tombe est à lui. On rejoue donc la même règle dans la situation la plus tentante.",
      "Il s'avance : couvre avec la main. Il recule : découvre.|Il reconnaît le jeu et recule vite. Ne {le/la} repousse pas : c'est la friandise que tu protèges.",
      "Il te regarde : « Oui ! », et donne-lui mieux que ce qui est au sol.|Laisser doit rapporter plus que prendre. Sinon, pourquoi laisserait-il ?",
      "Quand il réussit à chaque fois, dis « laisse » juste avant de poser.|On ajoute le mot une fois le geste acquis : ~il nomme ce qu'il sait déjà faire.",
      "À la fin, ramasse toi-même la friandise du sol.|S'il la mange après coup, « laisse » voudrait dire « attends un peu », et ce serait dangereux dehors."] }] },

  gamelle: { n: "La patience à la gamelle", w: "Patienter quelques secondes avant de manger, sans qu'on {le/la} retienne.",
    p: ["Le repas est un moment où l'envie est très forte et qui revient tous les jours : c'est un entraînement idéal, et ~il ne prend pas de temps en plus.", "Quand il s'agite, la gamelle remonte. Quand il se pose, elle descend. Il comprend que son propre calme fait arriver ce qu'il veut."],
    m: "Son repas habituel", v: "Des repas tranquilles, sans bousculade ni aboiements pendant que tu prépares.",
    e: ["{Le/La} faire attendre longtemps « pour voir » : on apprend la patience, pas la frustration.", "Jouer avec sa gamelle, la reprendre ou y mettre la main pendant qu'il mange : cela peut lui apprendre à la défendre.", "Exiger absolument un « assis » : debout et calme convient très bien."],
    c: "Il bondit à chaque fois ? Descends la gamelle de 10 cm seulement. S'il se fige ou grogne près de sa gamelle, arrête l'exercice et consulte un professionnel.", l: [
    { g: "La gamelle descend à mi-hauteur, il reste en place", r: "3 ou 4 essais, puis il mange", s: [
      "Tiens la gamelle contre toi et attends qu'il se calme.|{Assis/Assise} ou debout, peu importe : pattes au sol, sans aboyer. Ne demande rien.",
      "Descends-la lentement. S'il bondit, remonte-la sans un mot.|Ce n'est pas une punition, juste une conséquence : l'agitation éloigne le repas.",
      "Il reste en place : continue de descendre.|Il voit que son calme fait avancer les choses. Souvent, tout se débloque en deux ou trois repas.",
      "Avant qu'il craque, dis « Oui, mange ! » et pose la gamelle.|Arrête-toi sur une réussite. Ce signal lui dit clairement quand il a le droit d'y aller."] },
    { g: "Gamelle au sol 3 secondes avant le signal", r: "Une fois par repas", s: [
      "Descends la gamelle jusqu'au sol, en gardant la main dessus.|Ta main te permet de la reprendre facilement s'il se précipite.",
      "Il attend : lâche la gamelle et compte 1 seconde.|C'est la première fois qu'il pourrait se servir. Reste modeste sur la durée.",
      "Dis « Oui, mange ! » et recule d'un pas.|En reculant, tu lui laisses son espace : il mange l'esprit tranquille.",
      "Passe à 2 secondes le lendemain, puis à 3.|Ne dépasse pas 5 secondes : au-delà, on ne lui apprend rien de plus."] },
    { g: "Tu fais un pas de côté, il attend ton signal", r: "Une fois par repas", s: [
      "Pose la gamelle et redresse-toi complètement.|Pour {lui/elle}, ton corps qui se relève ressemble déjà à un feu vert. Il apprend à attendre le mot.",
      "Fais un demi-pas de côté, reviens, puis « Oui, mange ! ».|Il patiente même quand tu bouges : c'est un vrai palier.",
      "Augmente : un pas, puis deux.|Une seule difficulté à la fois. Si tu t'éloignes plus, raccourcis l'attente.",
      "Une fois sur trois, donne le signal tout de suite.|S'~il faut attendre toujours plus, l'exercice devient pénible. Des essais très faciles entretiennent l'envie."] }] },

  tapis: { n: "Le tapis du calme", w: "Un endroit à {lui/elle}, où ~il ne se passe que des choses douces.",
    p: ["Dire « calme-toi » à un chien ne lui apprend pas quoi faire. Le tapis, si : ~il lui donne une place et une activité précises, se poser.", "À force d'y vivre des moments agréables et lents, il se détend rien qu'en s'y installant. Comme le tapis se transporte, ce calme voyage avec {lui/elle}."],
    m: "Un petit tapis ou une couverture qui ne sert qu'à ça, une quinzaine de friandises", v: "Pendant ton repas, quand la sonnette retentit, chez des amis ou au café.",
    e: ["L'y envoyer pour {le/la} punir : le tapis doit rester l'endroit le plus agréable de la maison.", "{Le/La} pousser ou {le/la} tirer dessus : il doit y aller par choix.", "Récompenser en l'air ou avec une voix excitée : pose la friandise au sol, lentement."],
    c: "Il quitte le tapis ? Laisse-{le/la} faire, sans {le/la} rappeler. Il reviendra. Récompense plus souvent, au sol, entre ses pattes.", l: [
    { g: "Il va sur le tapis {tout seul/toute seule} et s'y couche", r: "3 minutes", s: [
      "Pose le tapis au sol devant {lui/elle}, comme un cadeau.|La nouveauté l'attire. Tu profites de sa curiosité au lieu de lui donner un ordre.",
      "Il le regarde, le renifle ou pose une patte : « Oui ! ».|Dépose la friandise sur le tapis. La récompense apparaît là où tu veux qu'il soit.",
      "Attends chaque fois un peu plus : deux pattes, quatre pattes, puis {couché/couchée}.|Tu avances par petites marches. Il se couche plus facilement si les friandises arrivent bas.",
      "À la fin, dis « c'est fini » et range le tapis.|S'~il restait au sol sans jamais rien rapporter, ~il perdrait sa magie."] },
    { g: "{Couché/Couchée} {détendu/détendue} 2 minutes pendant que tu restes sur ta chaise", r: "Une fois 2 à 3 minutes", s: [
      "Assieds-toi à côté du tapis avec un livre.|Ton propre calme compte : moins tu t'occupes de {lui/elle}, plus ~il lui est facile de se poser.",
      "Dépose une friandise toutes les 5 secondes, puis 10, puis 20.|Récompenser souvent évite qu'il se lève. Tu espaces ensuite, quand il s'installe vraiment.",
      "Récompense surtout les signes de détente.|Une hanche qui bascule, la tête posée, un soupir : c'est un chien qui se repose, et non un chien qui guette.",
      "Dis « c'est fini » avant qu'il se lève de {lui/elle}-même.|C'est toi qui termines, sur une réussite. Il apprend à attendre ce mot sans s'inquiéter."] },
    { g: "Il reste {posé/posée} pendant que la vie continue", r: "3 minutes", s: [
      "Lève-toi, rassieds-toi, puis récompense sur le tapis.|Pour {lui/elle}, si tu te lèves, ~il se passe quelque chose. On lui montre qu'il n'a pas besoin de suivre.",
      "Fais quelques pas, ouvre un placard, reviens récompenser.|Tu reviens toujours : rester devient plus intéressant que te coller.",
      "Ajoute une seule nouveauté à la fois.|Un bruit, ou la distance, ou la durée. S'il se lève, c'était trop : reviens un cran en arrière.",
      "Essaie dehors, dans un coin tranquille, en laisse.|Dehors, redémarre comme au premier jour, avec beaucoup de récompenses."] }] },

  calme: { n: "Attraper le calme", w: "Remarquer et récompenser les moments où il ne fait rien.",
    p: ["On parle à un chien quand ~il aboie, saute ou réclame, et on l'oublie quand ~il est sage. Sans le vouloir, on lui apprend que l'agitation attire l'attention.", "Ici, on fait l'inverse : c'est le calme qui rapporte. ~Il n'y a rien à demander, seulement à observer. Peu à peu, se poser devient une habitude."],
    m: "Une petite poignée de croquettes prise sur sa ration, dans un bol en hauteur", v: "Un chien qui sait s'ennuyer paisiblement, sans chercher sans cesse quoi faire.",
    e: ["Dire « Oui ! » ou {le/la} féliciter joyeusement : tu {le/la} réveilles. Ici, on reste silencieux.", "{Le/La} caresser vivement parce qu'il est {mignon/mignonne} : même effet.", "Attendre qu'il dorme : un simple regard détourné ou un bâillement mérite déjà une croquette."],
    c: "Il se lève dès que tu approches ? Lance la croquette de loin, sans {le/la} regarder, et continue ton chemin.", l: [
    { g: "Tu as récompensé 5 moments calmes aujourd'hui", r: "2 minutes d'observation, puis au fil de la journée", s: [
      "Assieds-toi et occupe-toi, sans le solliciter.|Tu recrées un moment ordinaire. C'est là que se construit le vrai calme.",
      "Guette le moindre relâchement.|Il se couche, soupire, tourne la tête, cligne des yeux : son corps descend d'un cran.",
      "Dépose doucement une croquette entre ses pattes.|Lentement et sans parler. Il garde sa position et reste dans cet état.",
      "Repars aussitôt, puis recommence plus tard.|Cinq petites croquettes réparties dans la journée valent mieux que cinq d'affilée."] },
    { g: "Il se repose en moins de 5 minutes après un jeu", r: "1 minute de jeu, puis on attend", s: [
      "Joue une minute avec {lui/elle}, puis arrête tout.|Tu fais monter un peu l'excitation, exprès, pour lui apprendre à redescendre.",
      "Range le jouet, assieds-toi et respire lentement.|S'il te sollicite, ignore-{le/la} sans {le/la} gronder. Le jeu est fini, ~il ne reste rien à obtenir.",
      "Au premier signe de détente, dépose une croquette.|Un bâillement, une position assise, un soupir : c'est le chemin du retour que tu récompenses.",
      "Remarque combien de temps ~il lui a fallu.|Cette durée est ta meilleure mesure : plus elle raccourcit, mieux il gère son excitation."] }] },

  cherche: { n: "Cherche !", w: "Faire travailler son nez pour faire redescendre la pression.",
    p: ["Renifler occupe beaucoup le chien et l'apaise : ~il ralentit, baisse la tête et se concentre. ~Il est difficile de renifler tranquillement et d'exploser en même temps.", "C'est aussi un secours très utile. Une fois le mot connu, tu peux dire « cherche » quand tu sens que la tension monte."],
    m: "Une poignée de croquettes de sa ration", v: "Après une rencontre difficile, avant une balade, quand des invités arrivent ou les jours de pluie.",
    e: ["Lui montrer chaque croquette du doigt : c'est son nez qui doit travailler.", "Le lancer quand il a déjà explosé et n'entend plus : éloigne-toi d'abord.", "Le faire avec deux chiens dans la même pièce : la nourriture au sol peut déclencher une dispute."],
    c: "Il abandonne vite ? Lance plus près, sur un sol lisse, avec quelque chose de plus odorant.", l: [
    { g: "Il met le nez au sol dès le mot « cherche »", r: "3 ou 4 lancers", s: [
      "Dis « cherche », puis lance 5 croquettes juste devant {lui/elle}.|Le mot vient en premier : ~il annonce que quelque chose est à trouver par terre.",
      "Laisse-{le/la} tout trouver, sans l'aider ni parler.|Il prend confiance en son nez. C'est la recherche qui l'apaise, plus que la nourriture.",
      "Recommence en éparpillant plus large.|Dans l'herbe ou sur un tapis épais, il doit vraiment flairer, donc ralentir.",
      "Termine par quelques minutes tranquilles.|Il est souvent plus {posé/posée} juste après : laisse-{le/la} en profiter."] }] },

  portes: { n: "La porte zen", w: "Une porte qui s'ouvre n'est plus un signal de départ.",
    p: ["Derrière une porte, ~il y a la balade, les odeurs, les gens : l'excitation y est à son maximum. S'il sort en trombe, il commence la balade déjà {survolté/survoltée}.", "Ici, la porte réagit à son attitude : il pousse, la porte se referme ; il patiente, la porte s'ouvre. Et c'est aussi une vraie sécurité, car un chien qui attend ne file pas dans la rue."],
    m: "Quelques friandises, et la laisse pour toute porte qui donne dehors", v: "Sortir calmement, ouvrir au livreur, faire descendre le chien de voiture sans danger.",
    e: ["{Le/La} retenir par le collier : il pousse plus fort. C'est la porte qui {le/la} freine, pas toi.", "Répéter « attends, attends » : ton silence est plus clair.", "Refermer trop vite : attention à son museau, à ses pattes et à sa queue, surtout s'il est {petit/petite}."],
    c: "Il fonce encore ? N'ouvre que de 2 cm. Beaucoup de petits essais faciles valent mieux qu'une grande ouverture ratée.", l: [
    { g: "Porte intérieure ouverte, il attend ton signal", r: "6 à 8 essais", s: [
      "Pose la main sur la poignée d'une porte intérieure.|On commence sans enjeu : derrière, ~il n'y a que le couloir. La règle s'apprend mieux au calme.",
      "Il s'avance : retire la main. Il recule ou s'arrête : remets-la.|Il découvre le lien : c'est {lui/elle} qui, en patientant, fait bouger la porte.",
      "Entrouvre. S'il avance, referme doucement sans {le/la} toucher.|Pas de reproche, on recommence. En général, il recule de {lui/elle}-même après quelques essais.",
      "La porte est ouverte et il attend : « Oui, passe ! ».|Passer est sa récompense. Le mot lui indique clairement qu'il peut y aller."] },
    { g: "Porte d'entrée ouverte 3 secondes, laisse détendue", r: "À chaque sortie", s: [
      "Mets la laisse, puis attends que l'excitation retombe.|Prendre la laisse {le/la} fait déjà monter. Tant qu'il sautille, on ne bouge pas, tranquillement.",
      "Reprends le même jeu avec la porte d'entrée.|Même règle, tentation plus forte. Compte deux ou trois minutes de plus les premiers jours.",
      "Porte ouverte, regarde dehors et compte jusqu'à 3.|Tu vérifies la rue, et lui apprend qu'une porte ouverte n'est pas une invitation.",
      "« Oui, passe ! » : la vraie récompense, c'est la sortie.|Aucune friandise ne vaut celle-là. Il a gagné sa balade en restant calme."] },
    { g: "Il attend aussi à la voiture et au portail", r: "3 ou 4 essais, laisse en main", s: [
      "Laisse en main, entrouvre la portière ou le portail.|Un chien généralise mal : ce qu'~il sait faire dans l'entrée, ~il doit le réapprendre ici.",
      "Il pousse : referme doucement en surveillant ses pattes.|Entrouvre très peu pour ne jamais {le/la} coincer.",
      "Il attend : prends bien la laisse, puis « Oui, passe ! ».|La laisse d'abord, le signal ensuite. Toujours dans cet ordre près d'une route.",
      "Recommence à chaque trajet.|C'est la répétition dans la vraie vie qui installe l'habitude."] }] },

  laisse: { n: "La laisse détendue", w: "C'est la laisse molle qui fait avancer, plus jamais la traction.",
    p: ["Un chien tire parce que cela marche : ~il tire, et ~il arrive à l'arbre. Chaque pas fait avec la laisse tendue l'entraîne à tirer.", "On inverse donc la règle : laisse tendue, tout s'arrête ; laisse souple, on avance. Une laisse tendue fait aussi monter la tension entre vous deux, alors qu'une laisse molle l'aide à rester calme devant ce qu'il croise."],
    m: "Un harnais en Y qui ne gêne pas les épaules, une laisse de 2 à 3 m, des friandises", v: "Des balades agréables, et un chien plus disponible quand tu croises quelqu'un.",
    e: ["Tirer en retour ou donner des coups de laisse : il tire plus fort, et cela peut lui faire mal.", "Vouloir marcher ainsi pendant toute la balade : c'est épuisant pour {lui/elle}. Cinq minutes suffisent.", "{Le/La} presser quand il renifle : c'est son moment à {lui/elle}."],
    c: "Trop {excité/excitée} au départ ? Fais 3 minutes de « cherche » devant la porte avant de marcher.", l: [
    { g: "10 pas à côté de toi à la maison", r: "3 minutes", s: [
      "À la maison ou au jardin, fais un seul pas.|Sans distraction, il peut se concentrer sur une chose : où il se trouve par rapport à toi.",
      "Il est à ta hauteur : « Oui ! », friandise contre ta jambe.|L'endroit où tu donnes compte : il revient là où les friandises apparaissent.",
      "Ajoute des pas : deux, trois, puis cinq.|Récompense souvent au début. Tu espaces quand il reste près de toi sans y penser.",
      "Change souvent de direction.|Il doit te suivre du coin de l'œil : c'est cette attention que tu retrouveras dehors."] },
    { g: "Une rue calme avec moins de 5 arrêts", r: "5 minutes", s: [
      "Choisis une rue tranquille et connue.|Dehors est bien plus difficile. Réussir cinq minutes vaut mieux que lutter une heure.",
      "La laisse se tend : arrête-toi, sans tirer.|Tirer ne fait plus avancer. Reste neutre, comme un arbre, et attends.",
      "Elle se détend, même un peu : « Oui ! » et on repart.|Repartir est la récompense. Il a trouvé {seul/seule} comment remettre la balade en route.",
      "Dis « va renifler » et donne-lui de longues pauses.|C'est ce qu'il préfère. Il marche mieux s'il sait qu'il pourra flairer."] },
    { g: "Laisse molle en croisant des passants", r: "5 à 10 minutes", s: [
      "Dans un lieu un peu animé, garde d'abord de la distance.|Plus c'est loin, plus c'est facile. La distance est ton réglage de difficulté.",
      "Récompense avant que la laisse se tende.|Tu vois le passant arriver ? C'est maintenant qu'~il faut payer son calme, pas après l'explosion.",
      "Passage difficile : fais un arc de cercle.|Contourner est poli entre chiens, et cela évite le face-à-face.",
      "Alterne marche attentive et « va renifler ».|L'effort de concentration s'épuise vite. Les pauses {le/la} rechargent."] }] },

  demitour: { n: "Le demi-tour joyeux", w: "Partir dans l'autre sens dans la bonne humeur, avant que ça chauffe.",
    p: ["Éviter une situation trop difficile n'est pas une défaite : chaque explosion évitée, c'est une mauvaise habitude qui ne se renforce pas.", "Répété cent fois quand tout va bien, le demi-tour devient un réflexe. Le jour où un chien surgit au coin de la rue, il te suit au lieu de se figer."],
    m: "Laisse, friandises excellentes", v: "Un chien au bout du trottoir, une trottinette, un passage étroit : vous partez tranquillement.",
    e: ["Ne l'utiliser que face à un problème : la phrase deviendrait une alerte. Fais-le surtout sans raison.", "{Le/La} tirer pour qu'il tourne : ce sont ta voix et ton mouvement qui l'entraînent.", "Attendre qu'il aboie pour partir : c'est trop tard, il n'écoute plus."],
    c: "Il reste {planté/plantée} ? Tu es trop près de ce qui l'attire. Recommence de plus loin.", l: [
    { g: "Il te suit au premier « on y va »", r: "8 demi-tours", s: [
      "En marchant à la maison, dis « on y va ! » d'un ton gai.|Toujours la même phrase. Ta voix joyeuse annonce un jeu, pas un danger.",
      "Tourne aussitôt et fais trois pas rapides.|Le mouvement donne envie de suivre : les chiens courent après ce qui s'éloigne.",
      "Il te rejoint : « Oui ! », friandise en continuant de marcher.|Il apprend que le bon côté, c'est celui où tu vas.",
      "Refais-le au jardin, puis dans une rue calme.|Change souvent de lieu, pour que la phrase marche partout."] },
    { g: "Demi-tour réussi avec une distraction au loin", r: "4 ou 5 demi-tours", s: [
      "Choisis une distraction facile et éloignée.|Une personne au bout de la rue, par exemple. On répète la scène à basse intensité.",
      "Il l'a vue mais reste souple : « on y va ! ».|Agis pendant qu'il est encore capable de t'entendre : oreilles mobiles, laisse molle.",
      "Tourne, avance et récompense trois fois de suite.|Partir doit être plus intéressant que rester.",
      "Laisse-{le/la} renifler et souffler avant de continuer.|La tension met du temps à redescendre. Un chien qui enchaîne finit par craquer."] }] },

  rappel: { n: "Le rappel en or", w: "Revenir vers toi doit être la meilleure affaire de sa journée.",
    p: ["Quand tu l'appelles, il compare : ce qu'il a sous le nez, ou toi. Pour qu'il te choisisse, ~il faut que revenir ait toujours valu la peine.", "On repart avec un mot neuf, car l'ancien a peut-être été répété en vain ou suivi d'un bain. Et on travaille en longe : ainsi, il ne peut pas découvrir que partir est plus amusant."],
    m: "Une friandise réservée au rappel (poulet, fromage), une longe de 5 à 10 m fixée au harnais", v: "Sa sécurité, et plus de liberté pour {lui/elle} en balade.",
    e: ["L'appeler pour rentrer, {le/la} laver ou {le/la} gronder : il apprend à ne pas venir. Va plutôt {le/la} chercher.", "{Le/La} gronder parce qu'il a mis du temps : tu punis son retour.", "Attacher la longe au collier : un arrêt brusque peut blesser son cou."],
    c: "Il hésite ? Accroupis-toi, recule, attire son attention. Ne répète pas le mot : va {le/la} chercher tranquillement.", l: [
    { g: "Il court vers toi à chaque appel dans la maison", r: "5 appels", s: [
      "Choisis un mot neuf, par exemple « ici ! ».|~Il n'a encore aucun mauvais souvenir attaché. Gardez tous le même à la maison.",
      "Appelle-{le/la} une seule fois, depuis la pièce d'à côté.|Une fois suffit : s'~il faut trois appels, il apprend à attendre le troisième.",
      "Il arrive : « Oui ! », puis cinq petites friandises une par une.|Une par une, la fête dure plus longtemps. Il se souvient d'un moment, pas d'une bouchée.",
      "Laisse-{le/la} repartir vivre sa vie.|Revenir ne met pas fin à la liberté. C'est le secret d'un bon rappel."] },
    { g: "9 rappels sur 10 au jardin, en longe", r: "5 appels au maximum", s: [
      "Attache la longe au harnais, jamais au collier.|Laisse-la traîner ou tiens-la avec du mou. Elle est là en secours, pas pour {le/la} tirer.",
      "Laisse-{le/la} explorer, puis appelle quand il relève la tête.|Choisis le bon instant : tu veux qu'il réussisse, pas qu'il t'ignore.",
      "Il arrive : fête, friandises, puis « va ».|Tu le paies deux fois : à manger, puis la liberté.",
      "Arrête après cinq appels.|Rare et précieux, le mot garde sa force."] },
    { g: "Il revient en longe malgré une distraction", r: "3 à 5 appels", s: [
      "Place-toi à bonne distance d'une distraction.|Assez loin pour qu'il soit {intéressé/intéressée}, mais pas aimanté.",
      "Appelle au moment où il décroche, pas au plus fort.|Une oreille qui bouge, un regard qui revient : c'est ta fenêtre.",
      "Récompense très fort, puis rends-lui sa liberté.|Plus le choix était difficile, plus la récompense doit être belle.",
      "Garde la longe des semaines, même quand ça marche.|Une seule fugue réussie peut défaire beaucoup de travail. Et certains chiens ne se lâchent qu'en lieu clos."] }] },

  sauts: { n: "Quatre pattes au sol", w: "Dire bonjour en gardant les pattes par terre.",
    p: ["Il saute pour approcher ton visage et obtenir ton attention. {Le/La} repousser, lui parler ou {le/la} gronder, c'est encore de l'attention : il recommence.", "On lui montre une autre façon d'obtenir la même chose. Les quatre pattes au sol font venir les caresses ; les sauts les font disparaître."],
    m: "Friandises, et une laisse quand ~il y a des visiteurs", v: "Des retrouvailles paisibles, des enfants et des personnes âgées en sécurité.",
    e: ["{Le/La} repousser avec les mains ou le genou : il y voit un jeu, et tu peux lui faire mal.", "Laisser certains l'encourager à sauter : pour {lui/elle}, la règle devient une loterie. Même un petit chien doit avoir la même règle.", "{Le/La} saluer d'une voix aiguë : tu allumes la mèche."],
    c: "Il saute quand même ? Récompense plus tôt et plus bas : la friandise doit toucher le sol avant qu'il décolle.", l: [
    { g: "Tu rentres dans la pièce, il reste au sol", r: "8 petites entrées", s: [
      "Sors 10 secondes, puis reviens calmement.|De petites absences donnent de petites retrouvailles : c'est plus facile que ton retour du travail.",
      "Il a quatre pattes au sol : « Oui ! », friandise par terre.|Dis-le vite, avant le saut. La friandise au sol lui donne une raison de rester en bas.",
      "Il saute : tourne-toi, bras croisés, sans parler.|Ton attention s'éteint. Dès qu'il repose les pattes, elle revient : le contraste est très parlant.",
      "Salue-{le/la} doucement, en t'accroupissant, la main sur le poitrail.|À sa hauteur, il n'a plus besoin de sauter pour t'atteindre."] },
    { g: "Un ami complice le salue sans saut", r: "5 approches", s: [
      "Garde-{le/la} en laisse, l'ami à 3 mètres.|Explique la règle à l'ami avant de commencer : c'est lui qui fait la moitié de l'exercice.",
      "L'ami avance si ton chien reste au sol, recule s'il décolle.|Sauter éloigne ce qu'il veut. Rester au sol le rapproche.",
      "Dépose des friandises au sol pendant l'approche.|Tu l'aides à garder la tête basse au moment le plus difficile.",
      "Une caresse de 2 secondes, puis l'ami s'écarte.|Trop long, et l'excitation remonte. Plusieurs saluts courts valent mieux."] },
    { g: "Un visiteur entre, il reste au sol ou va sur son tapis", r: "À chaque visite préparée", s: [
      "Avant d'ouvrir, mets la laisse et prépare les friandises.|La laisse t'évite de l'attraper ou de crier. Tu restes calme, donc {lui/elle} aussi.",
      "Demande au visiteur de l'ignorer pendant deux minutes.|Ni regard, ni parole, ni main tendue. L'excitation des premières minutes retombe seule.",
      "Récompense au sol tant qu'il garde les pattes par terre.|Il est {occupé/occupée} à réussir, au lieu d'être {occupé/occupée} à sauter.",
      "Il déborde ? Autre pièce, avec quelque chose à mâcher.|Ce n'est pas une punition. Tu l'aides à redescendre, et il réessaiera plus tard."] }] },

  jeu: { n: "On joue, on s'arrête", w: "Monter en excitation, puis savoir redescendre.",
    p: ["Un chien impulsif accélère très bien, mais freine mal. Le jeu permet d'entraîner le frein dans une situation où ~il s'amuse.", "Lâcher ou se calmer ne met pas fin au plaisir : cela le relance. Il apprend donc à garder un peu de contrôle, même très {excité/excitée}."],
    m: "Deux jouets identiques, assez longs pour garder tes mains loin de ses dents", v: "Il rend ce qu'il a dans la gueule et sait s'arrêter quand le jeu monte trop.",
    e: ["Tirer le jouet de sa gueule : il serre plus fort. C'est ton bout qui doit devenir ennuyeux.", "Jouer jusqu'à ce qu'il n'entende plus rien : arrête avant.", "{Le/La} secouer ou {le/la} soulever : garde des mouvements doux et horizontaux, surtout avec un petit chien ou un chiot."],
    c: "Il ne lâche pas ? Fais le mort, sans tirer, puis anime le second jouet au sol.", l: [
    { g: "Il lâche le jouet en moins de 3 secondes", r: "5 ou 6 échanges", s: [
      "Joue doucement avec le premier jouet, 10 secondes.|Assez pour qu'il s'amuse, pas assez pour qu'il s'emballe.",
      "Arrête de bouger : le jouet devient « mort ».|Colle ta main contre ta jambe. Un jouet qui ne résiste plus n'a plus d'intérêt.",
      "Il lâche : « Oui ! », et le second jouet s'anime aussitôt.|Lâcher fait repartir le jeu. Il n'a rien perdu, au contraire.",
      "Quand c'est fluide, dis « donne » juste avant de t'arrêter.|Le mot annonce ce qui va se passer. Il finira par lâcher dès qu'il l'entend."] },
    { g: "Il se pose de {lui/elle}-même pour relancer le jeu", r: "5 relances", s: [
      "Joue 15 secondes, puis dis « donne ».|On part de ce qu'il connaît déjà.",
      "Garde le jouet contre toi, immobile, et attends.|Ne demande rien. Il va essayer plusieurs choses avant de trouver.",
      "Il s'assoit ou se calme : « Oui, joue ! ».|Le calme devient la télécommande du jeu : c'est {lui/elle} qui appuie sur le bouton.",
      "Il saute vers le jouet : remonte-le et attends encore.|Sans gronder. Sauter éteint le jeu, se poser l'allume."] },
    { g: "Il s'arrête net même très {excité/excitée}", r: "3 relances, pas plus", s: [
      "Joue plus fort, mais 20 secondes au maximum.|On cherche l'excitation, tout en gardant de quoi réussir.",
      "Dis « donne », puis attends un regard calme.|Plus il est {monté/montée} haut, plus ~il lui faut de temps. Laisse-{le/la} faire.",
      "Relance trois fois, puis termine par « cherche ».|Finir par le nez l'aide à redescendre pour de bon.",
      "Il n'entend plus « donne » ? C'était trop fort.|La prochaine fois, joue moins longtemps. La bonne intensité est celle où il t'entend encore."] }] },

  mordille: { n: "Des dents douces", w: "Lui montrer où mettre ses dents, et que la peau arrête le jeu.",
    p: ["Mordiller est normal, surtout chez le chiot : ~il explore et soulage ses gencives. On ne supprime pas ce besoin, on lui donne une bonne cible.", "Une main qui s'agite est un jouet formidable, et crier l'excite. Une main immobile est ennuyeuse, un jouet qui bouge est passionnant : le choix devient facile."],
    m: "Des jouets à mâcher à portée de main dans chaque pièce", v: "Pouvoir jouer, {le/la} caresser, l'essuyer ou {le/la} brosser sans se faire pincer.",
    e: ["Retirer la main d'un coup : cela déclenche la poursuite.", "Lui tenir le museau ou {le/la} plaquer au sol : tu lui apprends à se méfier des mains.", "Jouer à la bagarre avec les mains, même quand il est {petit/petite}."],
    c: "Souvent, un jeune chien qui mordille fort est un chien trop fatigué. Propose-lui de dormir au calme.", l: [
    { g: "Il prend le jouet à la place de ta main", r: "3 minutes", s: [
      "Bouge lentement, un jouet dans l'autre main.|Tu gardes toujours une solution à lui proposer.",
      "Ses dents touchent ta peau : immobilise-toi, sans crier.|La main devient sans intérêt. ~Il n'y a plus ni bruit, ni mouvement, ni jeu.",
      "Il relâche : « Oui ! », et anime le jouet au sol.|Tu lui montres aussitôt ce qui est permis. Il a le droit de mordre, mais ça.",
      "Il insiste : lève-toi et arrête le jeu 20 secondes.|Une pause courte suffit. Plus longue, il ne fait plus le lien."] },
    { g: "Caresses 10 secondes sans coup de dents", r: "8 caresses", s: [
      "Caresse 2 secondes sur le côté du cou, puis arrête.|Commence par une zone qu'il apprécie. Évite le dessus de la tête et les pattes.",
      "Sa gueule est restée fermée : « Oui ! », friandise.|Être touché annonce de bonnes choses.",
      "Allonge petit à petit jusqu'à 10 secondes.|S'il se retourne vers ta main, c'était trop long ou trop fort.",
      "Il détourne la tête ou s'écarte : arrête.|C'est sa façon polie de dire non. S'il est {écouté/écoutée}, il n'a pas besoin de ses dents."] }] },

  sonnette: { n: "Ding dong, tapis", w: "La sonnette devient le signal d'aller se poser.",
    p: ["Aujourd'hui, le « ding dong » annonce un intrus : il fonce et aboie. La réaction part avant même qu'il réfléchisse.", "On change d'abord ce que le son annonce : des friandises. Ensuite seulement, on lui apprend quoi faire. S'il court vers son tapis, il ne peut pas foncer vers la porte en même temps."],
    m: "Un enregistrement de ta sonnette sur un téléphone, son tapis, beaucoup de petites friandises", v: "Livreur, voisins, invités : tu ouvres la porte tranquillement.",
    e: ["Démarrer avec la vraie sonnette, à plein volume : il explose et n'apprend rien.", "Crier « tais-toi » : pour {lui/elle}, tu aboies avec {lui/elle}.", "Travailler avec tous les chiens ensemble : ils s'entraînent mutuellement. Un seul à la fois."],
    c: "Il aboie dès le premier son ? Baisse le volume jusqu'à ce qu'il dresse juste une oreille.", l: [
    { g: "Au son faible, il te cherche des yeux", r: "8 sons, espacés", s: [
      "Passe le son très bas.|Il doit l'entendre sans s'inquiéter. C'est à ce niveau que son cerveau peut apprendre.",
      "Aussitôt, donne trois friandises, quoi qu'il fasse.|Il n'a rien à réussir : le son annonce simplement du bon. On change une émotion, pas un comportement.",
      "Attends 20 secondes au moins, puis recommence.|Le son d'abord, les friandises ensuite, puis plus rien : le lien doit être évident.",
      "Monte un peu le volume s'il reste {détendu/détendue}.|Il se tourne vers toi en entendant le son ? Parfait, il attend sa récompense."] },
    { g: "Au son, il va sur son tapis avec ton aide", r: "6 essais", s: [
      "Pose le tapis à 3 mètres de la porte d'entrée.|Assez loin pour rester calme, assez près pour qu'il voie ce qui se passe.",
      "Fais sonner, puis guide-{le/la} vers le tapis.|Marche avec {lui/elle} ou lance une friandise dessus. Tu lui montres le chemin.",
      "Il y est : plusieurs friandises, une par une, sur le tapis.|~Il faut que cette place soit bien plus intéressante que la porte.",
      "Recommence jusqu'à ce qu'il parte avant toi.|Le jour où il file {seul/seule} vers le tapis au son, il a compris."] },
    { g: "Un complice sonne, il attend sur le tapis", r: "3 ou 4 coups de sonnette", s: [
      "Demande à un proche de sonner pour de vrai, à l'heure convenue.|La vraie sonnette est plus forte. Préviens ton complice qu'~il va attendre un peu.",
      "Tapis, friandises, entrouvre la porte une seconde, reviens.|Tu reviens {le/la} récompenser à chaque fois : rester paie plus que suivre.",
      "Garde la laisse attachée au harnais.|C'est une sécurité si la porte s'ouvre trop grand, pas un moyen de {le/la} tirer.",
      "Au quotidien, préviens tes visiteurs : « j'arrive, une minute ».|Prends ce temps à chaque fois. Un coup sur deux, il ne comprendrait plus."] }] },

  merci: { n: "Merci, j'ai vu", w: "Il te prévient, tu en prends note, il peut s'arrêter.",
    p: ["Aboyer pour signaler un bruit fait partie du chien. Si personne ne répond, ~il insiste. Si tu cries, ~il croit que tu donnes l'alerte aussi.", "« Merci » lui dit : message reçu, je m'en occupe. On ne cherche pas le silence total, mais un ou deux aboiements, puis un chien qui vient te retrouver."],
    m: "Un petit bol de friandises près de la fenêtre ou de la porte", v: "Les passants, l'ascenseur, les bruits du couloir, le chien du voisin.",
    e: ["Dire « merci » d'un ton agacé : garde une voix basse et posée.", "{Le/La} laisser toute la journée devant la fenêtre : il s'entraîne à aboyer. Un film opaque ou un rideau aide beaucoup.", "{Le/La} punir ou utiliser un collier anti-aboiement : il peut avoir peur, sans rien apprendre d'utile."],
    c: "Il est trop {pris/prise} pour venir ? Approche-toi, présente la friandise devant son nez et guide-{le/la} loin de la fenêtre.", l: [
    { g: "Il revient vers toi après « merci »", r: "À chaque aboiement, 5 fois au plus", s: [
      "Il aboie : approche calmement et regarde ce qu'il montre.|Il voit que tu prends l'information au sérieux.",
      "Dis « merci » d'une voix basse, une seule fois.|Ce mot annonce la suite : maintenant, viens me voir.",
      "Recule de deux pas et lance quelques friandises vers toi.|Il quitte la fenêtre pour les chercher. Son nez prend le relais de sa voix.",
      "Il est près de toi : « Oui ! », puis propose une occupation.|Un jouet à mâcher, par exemple. Sinon, il retourne à son poste."] },
    { g: "Un ou deux aboiements, puis il vient te voir", r: "Au fil de la journée", s: [
      "Dis « merci » dès le premier aboiement, sans te lever.|Il connaît la suite, c'est {lui/elle} qui fait maintenant le chemin.",
      "Il vient : grosse récompense.|Plusieurs friandises d'affilée. Quitter la fenêtre de {lui/elle}-même est un vrai effort.",
      "Il entend un bruit et te regarde sans aboyer : fais la fête.|C'est le but ultime. Donne-lui ce que tu as de meilleur.",
      "Réponds à chaque fois, même en pleine activité.|Si tu ne réponds qu'une fois sur deux, il aboiera plus fort pour être {sûr/sûre}."] }] },

  chiens: { n: "Je vois un chien, je te regarde", w: "L'autre chien devient une bonne nouvelle.",
    p: ["Un chien qui explose en laisse n'est pas méchant : ~il est débordé, par la peur, la frustration ou l'excitation. À ce moment-là, ~il ne peut rien apprendre.", "On travaille donc de loin, là où il voit l'autre chien sans s'emballer. Chien en vue, friandise : peu à peu, l'émotion change, et il se tourne vers toi au lieu d'aboyer."],
    m: "Harnais, laisse de 3 m, friandises excellentes (poulet, fromage)", v: "Croiser un chien sur le trottoir sans tension ni détour héroïque.",
    e: ["T'approcher trop vite : la distance est la clé de tout l'exercice.", "Attendre qu'il soit sage pour récompenser au niveau 1 : la friandise arrive parce qu'~il y a un chien, c'est tout.", "Raccourcir la laisse en voyant un chien : il sent la tension et en déduit qu'~il y a un danger.", "Forcer un bonjour nez à nez."],
    c: "Il fixe, se raidit ou refuse la friandise ? Tu es trop près. Éloigne-toi tout de suite, sans {le/la} gronder.", l: [
    { g: "Il voit un chien de loin et mange tranquillement", r: "5 minutes, 4 ou 5 chiens", s: [
      "Installe-toi là où les chiens passent loin, à 50 mètres ou plus.|Un grand parc ou un parking. S'il mange volontiers et reste souple, la distance est bonne.",
      "Il regarde un chien : « Oui ! », friandise tout de suite.|Il n'a rien à faire de plus. Chien en vue veut dire poulet.",
      "Continue tant que le chien est visible, arrête dès qu'il disparaît.|Ce contraste est important : c'est bien l'autre chien qui fait venir les friandises.",
      "Pars au bout de 5 minutes, sur une réussite.|C'est fatigant pour {lui/elle}. Peu, mais bien, vaut mieux que beaucoup."] },
    { g: "Il regarde le chien, puis se tourne vers toi {tout seul/toute seule}", r: "5 minutes, 4 ou 5 chiens", s: [
      "À la même distance, attends une seconde avant de parler.|Il attend sa friandise. Ne la voyant pas venir, il va la demander des yeux.",
      "Il se tourne vers toi : « Oui ! », plusieurs friandises.|C'est le grand moment : il a vu un chien et il a choisi de te regarder.",
      "Il reste {bloqué/bloquée} plus de 3 secondes : éloigne-toi.|Il n'arrive pas à décrocher, donc c'était trop dur. Quelques mètres suffisent souvent.",
      "Laisse-{le/la} renifler entre deux passages.|Il évacue la tension et repart à neuf."] },
    { g: "Il croise un chien calme en restant souple", r: "2 ou 3 croisements", s: [
      "Rapproche-toi de quelques mètres seulement par rapport à d'habitude.|Une seule chose change : la distance. Choisis un chien tranquille.",
      "Marche en courbe, jamais droit sur l'autre.|Entre chiens, arriver de face est impoli, voire menaçant. L'arc de cercle apaise.",
      "Récompense chaque regard vers toi pendant le croisement.|Tu l'accompagnes tout du long, sans attendre la fin.",
      "Continue ta route sans vous arrêter.|Croiser suffit. Il n'est pas obligé de saluer tous les chiens."] }] },

  poursuite: { n: "Ça bouge, je reste", w: "Voir filer quelque chose, et te consulter avant de partir.",
    p: ["Le mouvement déclenche la poursuite tout seul, surtout chez les chiens de berger, de chasse et les lévriers. Courir est en soi une énorme récompense : plus il poursuit, plus il voudra poursuivre.", "On n'efface pas cet instinct. On entraîne une pause : ça bouge, je m'arrête, je regarde mon humain. Et parfois, la récompense est justement de pouvoir courir."],
    m: "Laisse ou longe attachée au harnais, une balle, des friandises", v: "Vélos, joggeurs, chats, trottinettes, feuilles qui volent.",
    e: ["{Le/La} tester sans laisse « pour voir » : une seule poursuite réussie {le/la} motive pour des semaines.", "Commencer avec un vrai vélo : c'est la version la plus difficile.", "Lancer la balle à répétition : cela entretient l'envie de poursuivre."],
    c: "Il part comme une flèche ? C'était trop rapide ou trop proche. Fais rouler plus lentement et plus loin.", l: [
    { g: "La balle roule, il te regarde", r: "8 lancers", s: [
      "En laisse à la maison, fais rouler une balle lentement.|Une balle lente est un mini-vélo. La laisse l'empêche de réussir la poursuite.",
      "Garde la laisse souple et ne donne pas d'à-coup.|Tiens-toi stable. La laisse {le/la} limite, elle ne {le/la} corrige pas.",
      "Il décroche et te regarde : « Oui ! », friandise.|Quelques secondes peuvent passer. Attends en silence.",
      "Une fois sur trois, dis « va chercher ! ».|Attendre lui donne le droit de courir. Le contrôle devient le chemin vers le plaisir."] },
    { g: "Une personne trottine, il reste avec toi", r: "6 passages", s: [
      "Demande à un proche de marcher vite à 10 mètres.|Quelqu'un de connu est moins excitant qu'un inconnu, et tu choisis sa vitesse.",
      "Récompense chaque regard vers toi.|Il apprend qu'un mouvement se partage avec toi au lieu de se poursuivre.",
      "La personne trottine, puis court.|Augmente la vitesse sans réduire la distance : une seule difficulté à la fois.",
      "Il se fige, corps bas, regard fixe : éloignez-vous.|C'est l'instant juste avant la poursuite. Apprends à le reconnaître, ~il te servira partout."] },
    { g: "Un vélo passe au loin, il se tourne vers toi", r: "5 minutes, 4 ou 5 vélos", s: [
      "Installe-toi loin d'une piste cyclable, en laisse.|S'il peut manger et bouger normalement, tu es à la bonne distance.",
      "Un vélo apparaît : « Oui ! », friandises pendant le passage.|Comme au tout début, il n'a rien à faire. Vélo veut dire bonnes choses.",
      "Attends ensuite qu'il se tourne vers toi {tout seul/toute seule}.|Compte une ou deux secondes. S'il te regarde, récompense très fort.",
      "Garde toujours la longe près du gibier et des troupeaux.|Même {entraîné/entraînée}, l'instinct peut l'emporter. La longe protège tout le monde."] }] },

  echange: { n: "On échange", w: "Rendre un objet devient une bonne affaire.",
    p: ["Si on lui arrache ce qu'il trouve, il apprend à l'avaler vite, à se sauver ou à le défendre. C'est l'inverse de ce qu'on veut.", "Avec l'échange, ta main qui approche apporte toujours mieux. Il rend volontiers, et le jour où il a quelque chose de dangereux dans la gueule, tu peux l'aider."],
    m: "Un jouet banal, des friandises meilleures que ce qu'il tient", v: "Chaussette volée, os trouvé dans la rue, télécommande.",
    e: ["Lui courir après : c'est un jeu génial pour {lui/elle}.", "Ouvrir sa gueule de force, sauf danger immédiat.", "Ne jamais lui rendre l'objet : il apprend que donner, c'est perdre."],
    c: "Il se raidit, grogne ou avale plus vite ? N'insiste pas et ne {le/la} gronde pas : demande l'aide d'un professionnel.", l: [
    { g: "Il lâche un jouet dès qu'il sent la friandise", r: "6 échanges", s: [
      "Laisse-{le/la} prendre un jouet banal.|On commence avec un objet auquel il ne tient pas : lâcher est alors facile.",
      "Présente une friandise tout près de son nez.|Il ne peut pas garder et manger à la fois. Il choisit.",
      "Il ouvre la gueule : « Oui ! », et donne la friandise.|Ne te jette pas sur l'objet : laisse-{le/la} manger tranquillement.",
      "Rends-lui le jouet.|Il a gagné deux fois. Il n'aura aucune raison de se méfier la prochaine fois."] },
    { g: "Il lâche au mot « donne » sans voir la friandise", r: "6 échanges", s: [
      "Dis « donne », attends une seconde, puis montre la friandise.|Le mot annonce l'échange. Il va bientôt lâcher dès qu'il l'entend.",
      "Garde la friandise cachée de plus en plus longtemps.|Il doit répondre au mot, et non à la vue de la nourriture.",
      "Change d'objet, du plus banal au plus précieux.|Chaque objet est un niveau de difficulté. Prends ton temps.",
      "Trois fois sur quatre, rends-lui ce qu'il a donné.|La confiance se construit là. Le jour où tu dois garder l'objet, il l'acceptera."] }] },

  trottoir: { n: "Le trottoir piégé", w: "S'entraîner à laisser la nourriture par terre, avant la vraie rue.",
    p: ["Dans la rue, chaque morceau avalé est une récompense immédiate : l'habitude se renforce toute seule, et certains déchets sont dangereux.", "Ici, c'est toi qui poses les pièges. Il ne peut pas se servir, et il découvre qu'ignorer la nourriture au sol en rapporte une meilleure dans ta main."],
    m: "Laisse, une boîte percée de trous, friandises meilleures que l'appât", v: "Restes de repas, os de poulet, trouvailles au parc.",
    e: ["Tirer sur la laisse pour l'écarter : il se dépêche d'avaler.", "Commencer avec des aliments accessibles : une seule réussite et il recommencera.", "Poser l'appât sans surveiller : ramasse toujours tout."],
    c: "Dans les zones à risque, une muselière panier apprise en douceur protège vraiment. Il doit pouvoir haleter et boire.", l: [
    { g: "Il passe devant la boîte et te regarde", r: "6 passages", s: [
      "Mets de la nourriture dans une boîte percée, posée au sol.|Il la sent sans pouvoir la prendre : même s'il se trompe, il ne gagne rien.",
      "Passe en laisse à 2 mètres.|Assez loin pour qu'il puisse encore réfléchir.",
      "Il détourne la tête de la boîte : « Oui ! », donne mieux.|Même principe que la main fermée : renoncer rapporte.",
      "Rapproche-toi de 50 cm après trois réussites.|S'il se remet à tirer vers la boîte, repars un peu plus loin."] },
    { g: "Il laisse un aliment au sol pendant la balade", r: "3 pièges", s: [
      "Dépose à l'avance trois morceaux sans danger sur ton trajet.|Du pain ou des croquettes. Retiens bien où ils sont.",
      "À 2 mètres, laisse courte mais souple, dis « laisse ».|Dis-le avant qu'il y soit. Le nez dessus, c'est trop tard.",
      "Il te regarde : « Oui ! », grosse récompense.|Il vient de résister à une vraie tentation, dehors. Paie-{le/la} bien.",
      "Ramasse tout ce qui reste.|Pour les autres chiens, et pour qu'il ne se serve pas au retour."] }] },

  chacun: { n: "Chacun son tour", w: "Attendre calmement pendant que l'autre chien travaille.",
    p: ["À plusieurs, l'excitation est contagieuse : l'un aboie, l'autre suit. Et voir son copain recevoir des friandises est très frustrant.", "On apprend à chacun que le tour de l'autre annonce le sien. Celui qui attend est récompensé aussi : patienter est un vrai travail."],
    m: "Un tapis par chien, une barrière ou une porte vitrée au début", v: "Repas, départs en balade, caresses et séances d'entraînement à plusieurs.",
    e: ["Commencer trop tôt : chacun doit d'abord bien connaître son tapis, tout seul.", "Oublier celui qui attend : c'est lui qui fournit le plus gros effort.", "Laisser traîner de la nourriture entre eux."],
    c: "L'un fixe l'autre ou se raidit près de la nourriture ? Sépare-les dans deux pièces et travaille avec un seul à la fois.", l: [
    { g: "L'un travaille, l'autre patiente derrière la barrière", r: "3 tours chacun", s: [
      "Un chien derrière une barrière, avec quelque chose à lécher.|Il est occupé et ne peut pas intervenir. Lécher l'apaise.",
      "Fais 30 secondes d'exercice facile avec l'autre.|Très court : c'est l'attente du premier que l'on entraîne.",
      "Va récompenser celui qui attendait, puis échange les rôles.|Il découvre que son tour arrive toujours.",
      "Termine par un repos pour tout le monde.|Chacun dans son coin, avec quelque chose à mâcher si tout se passe bien."] },
    { g: "Chacun attend sur son tapis, sans barrière", r: "2 minutes", s: [
      "Un tapis par chien, à 2 mètres l'un de l'autre.|La distance évite les tensions autour des friandises.",
      "Dis un prénom : seul ce chien reçoit une friandise.|Chacun apprend à écouter son nom. Dépose-la bien sur son tapis.",
      "Récompense aussitôt celui qui n'a pas bougé.|Pour lui, entendre l'autre prénom devient une bonne nouvelle.",
      "Garde des tours très courts.|Dès que l'un se lève sans cesse, on arrête : c'était assez pour aujourd'hui."] }] },
};
Object.values(EX).forEach(e => e.l.forEach(l => l.s = l.s.map(x => x.split("|"))));

// À lire avant la première séance.
const GUIDE = [
  ["Un chien impulsif, c'est quoi ?", "C'est un chien chez qui l'envie passe avant la réflexion : il voit, il fonce. Il ne le fait pas exprès, et il ne cherche pas à te dominer. L'autocontrôle se muscle, avec de petits efforts réussis très souvent."],
  ["Comment il apprend", "Il répète ce qui lui a rapporté quelque chose, et abandonne ce qui ne rapporte rien. Notre travail consiste donc à payer le calme et la patience, et à faire en sorte que foncer ne marche plus. Pas besoin de crier ni de punir : la peur excite ou bloque, elle n'apprend pas quoi faire."],
  ["Le bon moment", "Tout se joue à la seconde près. Tu dis « Oui ! » à l'instant exact où il fait bien, puis tu donnes la friandise. C'est le tout premier exercice du plan."],
  ["La bonne friandise", "Petite comme un demi-pois, molle, avalée en une seconde. À la maison, ses croquettes suffisent souvent. Dehors ou devant une grosse tentation, sors le poulet ou le fromage. Pour un très petit chien, coupe encore plus petit et retire l'équivalent de sa gamelle."],
  ["Le bon niveau", "Vise 8 réussites sur 10. En dessous, c'est trop dur : simplifie. Au-dessus, ajoute une seule difficulté : plus long, plus près ou plus animé, jamais les trois ensemble."],
  ["Quand s'arrêter", "Il bâille, se lèche le nez, se gratte, renifle partout ou s'éloigne ? Il fatigue ou se sent dépassé. Fais un essai très facile, récompense et termine. Trois bonnes minutes valent mieux que dix de trop."],
  ["Avec deux chiens", "Un seul à la fois, l'autre dans une autre pièce avec quelque chose à mâcher. Chacun apprend mieux, et ils ne s'excitent pas mutuellement."],
  ["C'est normal si…", "Il y a des jours sans, surtout à l'adolescence. Et quand un comportement ne marche plus, il s'intensifie souvent un peu avant de disparaître : tiens bon, c'est bon signe."],
];
const PREP = ["Des friandises petites et molles, et une poche pour les garder", "Un tapis ou une petite couverture par chien, à ranger entre les séances", "Un harnais en Y et une laisse de 2 à 3 m", "Quelque chose à mâcher ou à lécher pour celui qui attend", "Les mêmes mots pour toute la maison : « Oui ! », « laisse », « passe », « ici »"];

const TIPS = [
  ["Le sommeil d'abord", "Un chien adulte dort ou somnole la plus grande partie de la journée, un chiot encore plus. Un chien qui manque de repos tient beaucoup moins en place."],
  ["Laisse-{le/la} renifler", "Dix minutes de balade au rythme de son nez {le/la} détendent souvent plus qu'un long lancer de balle."],
  ["À mâcher", "Mâcher et lécher aident à redescendre. Propose un tapis à lécher ou un jouet garni après un moment fort."],
  ["Une seule difficulté", "Plus long, plus loin ou plus animé : change une seule chose à la fois."],
  ["Finis sur du facile", "Termine toujours par un exercice qu'il réussit les yeux fermés, puis laisse-{le/la} tranquille."],
  ["Trois réussites, on avance", "Deux échecs de suite ? Rends l'exercice plus simple. Ce n'est pas reculer, c'est bien doser."],
  ["Tout le monde pareil", "Écris vos mots (« laisse », « ici », « passe ») sur le frigo pour que toute la famille dise la même chose."],
  ["Un grognement est une info", "Ne {le/la} punis pas : il te dit qu'il est mal à l'aise. Éloigne-{le/la} et cherche pourquoi."],
  ["Compte ses friandises", "Prends-les sur sa ration du jour et coupe-les petites, comme un petit pois."],
  ["Moins de balle", "Les lancers à répétition font monter l'excitation. Quelques-uns, entrecoupés de pauses et de recherche, suffisent."],
  ["Les jours sans", "Orage, visite, mauvaise nuit : saute la séance et fais juste « cherche ». Demain ira mieux."],
];

const SOS = [
  ["Ne dis plus rien", "Pas de cri, pas de « non ». Souffle et relâche tes épaules."],
  ["Prends de la distance", "Tourne et éloigne-toi en courbe, jusqu'à ce qu'il puisse de nouveau te regarder. À la maison, ferme une porte entre {lui/elle} et le déclencheur."],
  ["Lance « cherche »", "Éparpille une poignée de croquettes au sol. Le nez en bas, la pression descend. S'il ne mange pas, éloigne-toi encore."],
  ["Laisse-{le/la} redescendre", "Au calme, sans exercice, pendant une bonne demi-heure. La tension peut mettre des heures à retomber : garde une fin de journée facile."],
];
