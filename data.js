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
  berger:    { n: "Chien de berger", ears: "up", f: ["poursuite-1", "calme-2"], t: "Il a été sélectionné pour réagir au moindre mouvement. Il apprend très vite, y compris à s'agiter : apprends-lui le repos autant que le travail." },
  retriever: { n: "Retriever, chien d'eau", ears: "down", f: ["jeu-1", "echange-1"], t: "Il aime porter et partager, et les gens l'enthousiasment. Un jouet à garder en bouche l'aide souvent à rester au sol." },
  arret:     { n: "Chien d'arrêt, spaniel", ears: "down", f: ["cherche-1", "rappel-1"], t: "Il a besoin de courir et de chercher. Quelques minutes de flair avant la séance le rendent bien plus disponible." },
  courant:   { n: "Chien courant, chien de piste", ears: "down", f: ["cherche-1", "rappel-1"], t: "Son nez passe avant ses oreilles. Paie-le avec des odeurs : « tu me regardes, puis tu vas renifler » marche mieux qu'une croquette." },
  terrier:   { n: "Terrier", ears: "half", f: ["jeu-1", "jeu-2"], t: "Il démarre au quart de tour et ne lâche pas l'affaire. Des séances très courtes et beaucoup de jeu avec des règles claires." },
  bully:     { n: "Type bull et staff", ears: "half", f: ["jeu-1", "sauts-1"], t: "Très proche des humains et débordant de joie. L'excitation des retrouvailles est souvent son point sensible : salue-le doucement." },
  molosse:   { n: "Molosse, chien de garde", ears: "down", f: ["laisse-1", "merci-1"], t: "Il réfléchit avant d'agir et pèse lourd au bout d'une laisse. Travaille la marche tôt, sans jamais entrer dans le rapport de force." },
  nordique:  { n: "Nordique, spitz, primitif", ears: "up", f: ["laisse-1", "rappel-1"], t: "Tirer et partir loin sont dans son bagage. Garde une longe hors des lieux clos, même quand le rappel progresse." },
  levrier:   { n: "Lévrier", ears: "half", f: ["poursuite-1", "rappel-1"], t: "Calme à la maison, fusée dehors : tout passe par la vue. Ne le lâche que dans un lieu clos." },
  compagnie: { n: "Petit chien de compagnie", ears: "down", f: ["merci-1", "sauts-1"], t: "On lui passe souvent ce qu'on refuserait à un grand chien. Mêmes règles pour tous, et respecte-le quand il ne veut pas être porté." },
  caniche:   { n: "Caniche et cousins", ears: "down", f: ["calme-2", "jeu-1"], t: "Très fin observateur, il anticipe tout. Varie l'ordre des exercices et récompense surtout les moments calmes." },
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

const EX = {
  marqueur: { n: "Le mot magique", w: "« Oui ! » dit à ton chien la seconde exacte où il a fait ce qu'il faut. Tous les autres exercices s'en servent.", m: "15 petites friandises", c: "Il s'éloigne ? Change de pièce, prends meilleur, fais-en seulement cinq.", l: [
    { g: "Il tourne la tête vers toi dès qu'il entend « Oui ! »", s: ["Installe-toi dans une pièce calme, friandises dans la poche.", "Dis « Oui ! » d'un ton léger, puis donne une friandise dans la seconde.", "Attends qu'il regarde ailleurs et recommence, 10 fois.", "Toujours le mot d'abord, la main ensuite."] }] },
  regard: { n: "Regarde-moi", w: "Un chien qui sait revenir à toi du regard fait une pause avant d'agir. C'est l'inverse de l'impulsivité.", m: "Friandises", c: "Il ne quitte pas la friandise des yeux ? Mets-la dans ton dos et attends sans rien dire.", l: [
    { g: "8 regards sur 10 sans que tu l'appelles", s: ["Reste debout devant lui, sans parler.", "Attends. Dès que ses yeux croisent les tiens : « Oui ! », friandise.", "Lance la friandise un peu plus loin pour qu'il ait à revenir.", "Quand il revient tout seul, ajoute son prénom juste avant."] },
    { g: "Il te regarde 3 secondes malgré la friandise", s: ["Tiens une friandise bras tendu sur le côté.", "Il la fixe : ne dis rien, ne bouge pas.", "Il quitte la friandise pour tes yeux : « Oui ! », récompense de l'autre main.", "Allonge peu à peu : 1, 2, puis 3 secondes."] },
    { g: "Il répond à son prénom dehors, 8 fois sur 10", s: ["Va dans un coin tranquille dehors, en laisse.", "Laisse-le renifler une minute, puis dis son prénom une seule fois.", "Il te regarde : « Oui ! », friandise, puis « va » et il repart renifler.", "Rapproche-toi peu à peu des endroits animés."] }] },
  poing: { n: "La main fermée", w: "Il découvre que foncer ne donne rien et que patienter ouvre la porte. C'est l'exercice clé de l'autocontrôle.", m: "Friandises simples et friandises excellentes", c: "Il mord ou gratte la main ? Mets un gant ou garde la main contre ta jambe, et récompense le moindre recul.", l: [
    { g: "Il recule la tête en moins de 2 secondes", s: ["Ferme le poing sur une friandise et présente-le à hauteur de museau.", "Il lèche, pousse, gratte : ne dis rien, ne retire pas la main.", "Il recule, même une demi-seconde : « Oui ! ».", "Récompense-le avec l'autre main."] },
    { g: "Main ouverte 5 secondes sans qu'il plonge", s: ["Présente la friandise main ouverte.", "Il avance ? Referme doucement, sans gronder. Il recule ? Rouvre.", "Il reste en retrait devant la main ouverte : « Oui ! », récompense de l'autre main.", "Vise 1 seconde, puis 3, puis 5."] },
    { g: "Friandise au sol, il te regarde quand tu dis « laisse »", s: ["Pose une friandise au sol, ta main prête à la couvrir.", "Il s'avance : couvre. Il recule : découvre.", "Il te regarde : « Oui ! », et donne-lui mieux que ce qui est au sol.", "Quand c'est fluide, dis « laisse » juste avant de poser.", "Ramasse toi-même la friandise à la fin."] }] },
  gamelle: { n: "La patience à la gamelle", w: "Deux entraînements gratuits par jour, au moment où sa motivation est la plus forte.", m: "Le repas habituel", c: "Il se lève toujours ? Descends la gamelle de 10 cm seulement. S'il se fige ou grogne près de la gamelle, arrête l'exercice et demande de l'aide à un pro.", l: [
    { g: "La gamelle descend à mi-hauteur, il reste en place", s: ["Tiens la gamelle, attends qu'il se pose de lui-même (assis ou debout calme).", "Descends-la doucement. Il bondit : remonte, sans un mot.", "Il attend : continue de descendre.", "Avant qu'il craque, dis « Oui, mange ! » et pose."] },
    { g: "Gamelle au sol 3 secondes avant le signal", s: ["Descends la gamelle jusqu'au sol, main dessus.", "Il attend : retire la main et compte 1 seconde.", "« Oui, mange ! ». Demain 2 secondes, puis 3.", "N'allonge pas au-delà de 5 secondes : on apprend la patience, pas la frustration."] },
    { g: "Tu fais un pas de côté, il attend ton signal", s: ["Pose la gamelle et redresse-toi.", "Fais un demi-pas de côté, reviens, « Oui, mange ! ».", "Puis un vrai pas, puis deux.", "Une fois sur trois, donne le signal tout de suite pour que ça reste facile."] }] },
  tapis: { n: "Le tapis du calme", w: "Un endroit où il ne se passe que des choses douces. Tu pourras l'emporter partout : chez des amis, au café.", m: "Un tapis ou une couverture qui ne sert qu'à ça", c: "Il quitte le tapis ? Laisse-le faire, attends qu'il revienne. Récompense plus souvent, au sol entre ses pattes.", l: [
    { g: "Il va sur le tapis tout seul et s'y couche", s: ["Pose le tapis au sol comme si c'était un événement.", "Il le regarde, le renifle, met une patte : « Oui ! », friandise posée dessus.", "Attends un peu plus : deux pattes, quatre pattes, puis couché.", "Range le tapis à la fin de la séance."] },
    { g: "Couché détendu 2 minutes pendant que tu es assis", s: ["Assieds-toi à côté du tapis avec un livre.", "Dépose une friandise toutes les 5 secondes, puis 10, puis 20.", "Récompense surtout la hanche basculée, la tête posée, le soupir.", "Dis « c'est fini » et invite-le à partir."] },
    { g: "Il reste posé pendant que la vie continue", s: ["Lève-toi, rassieds-toi, récompense.", "Traverse la pièce, ouvre un placard, reviens récompenser.", "Ajoute une seule difficulté à la fois.", "Essaie ensuite le tapis dehors, dans un coin tranquille."] }] },
  calme: { n: "Attraper le calme", w: "On remarque toujours un chien quand il s'agite. Ici, c'est le calme qui rapporte.", m: "Quelques croquettes de sa ration dans un bol en hauteur", c: "Il se lève dès que tu approches ? Lance la croquette de loin, en silence, et repars.", l: [
    { g: "Tu as récompensé 5 moments calmes aujourd'hui", s: ["Assieds-toi et occupe-toi sans le solliciter.", "Il se couche, soupire ou regarde ailleurs : dépose une croquette entre ses pattes.", "Pas de « Oui ! » ici, pas de caresses vives : reste neutre et lent.", "Continue comme ça au fil de la journée."] },
    { g: "Il se repose en moins de 5 minutes après un jeu", s: ["Joue une minute avec lui, puis arrête tout.", "Respire lentement et attends sans parler.", "Au premier signe de descente (assis, bâillement, couché), dépose une croquette.", "Note mentalement le temps qu'il lui faut : c'est ta mesure de progrès."] }] },
  cherche: { n: "Cherche !", w: "Renifler apaise et occupe la tête. C'est aussi ta meilleure sortie de secours quand la pression monte.", m: "Une poignée de croquettes", c: "Il abandonne ? Lance plus près et plus visible. Avec plusieurs chiens, fais-le chacun dans sa pièce.", l: [
    { g: "Il met le nez au sol dès le mot « cherche »", s: ["Dis « cherche », puis lance 5 croquettes juste devant lui.", "Laisse-le tout trouver sans l'aider.", "Recommence en éparpillant plus large, dans l'herbe ou sur un tapis.", "Termine par une pause au calme."] }] },
  portes: { n: "La porte zen", w: "Les portes concentrent toute son excitation. Attendre une seconde ici se retrouve partout ailleurs.", m: "Friandises, laisse pour la porte d'entrée", c: "Il fonce encore ? Entrouvre de 2 cm seulement. La porte fait le travail, pas ta voix.", l: [
    { g: "Porte intérieure ouverte, il attend ton signal", s: ["Pose la main sur la poignée d'une porte intérieure.", "Il s'avance : retire la main. Il recule : remets-la.", "Entrouvre. Il avance : referme doucement, sans le toucher.", "La porte est ouverte et il attend : « Oui, passe ! »."] },
    { g: "Porte d'entrée ouverte 3 secondes, laisse détendue", s: ["Mets la laisse, puis attends que l'excitation retombe.", "Même jeu avec la porte d'entrée : elle s'ouvre s'il patiente.", "Regarde dehors, compte jusqu'à 3.", "« Oui, passe ! » : la récompense, c'est la sortie."] },
    { g: "Il attend aussi à la voiture et au portail", s: ["Laisse attachée, entrouvre le coffre ou la portière.", "Il pousse : referme doucement en veillant aux pattes et à la queue.", "Il attend : rattrape la laisse, puis « Oui, passe ! ».", "Garde toujours la laisse en main près d'une route."] }] },
  laisse: { n: "La laisse détendue", w: "S'il avance quand il tire, tirer marche. On inverse la règle : c'est la laisse molle qui fait avancer.", m: "Harnais en Y, laisse de 2 à 3 m, friandises", c: "Trop d'excitation au départ ? Fais 3 minutes de « cherche » devant la porte avant de marcher.", l: [
    { g: "10 pas à côté de toi à la maison", s: ["À la maison ou au jardin, fais un pas.", "Il est à ta hauteur : « Oui ! », friandise le long de ta jambe.", "Puis deux pas, trois pas, cinq pas.", "Change souvent de direction, avec le sourire."] },
    { g: "Une rue calme avec moins de 5 arrêts", s: ["Choisis une rue tranquille et 5 minutes seulement.", "La laisse se tend : arrête-toi, sans tirer en retour.", "Elle se détend, même un peu : « Oui ! » et on repart.", "Offre-lui des pauses pour renifler : c'est sa meilleure paie."] },
    { g: "Laisse molle en croisant des passants", s: ["Dans un lieu un peu animé, garde tes distances au début.", "Récompense avant que la tension arrive, pas après.", "Passage difficile : raccourcis ton trajet, élargis la courbe.", "Alterne marche attentive et « va renifler »."] }] },
  demitour: { n: "Le demi-tour joyeux", w: "Partir dans l'autre sens dans la bonne humeur évite la plupart des explosions.", m: "Laisse, friandises excellentes", c: "Il reste planté ? Tu es trop près de ce qui l'attire. Recommence plus loin.", l: [
    { g: "Il te suit au premier « on y va »", s: ["En marchant à la maison, dis « on y va ! » d'un ton gai.", "Tourne aussitôt et fais trois pas rapides.", "Il te rejoint : « Oui ! », friandise en mouvement.", "Refais-le au jardin, puis dans la rue sans distraction."] },
    { g: "Demi-tour réussi avec une distraction au loin", s: ["Choisis une distraction facile et éloignée.", "Il l'a vue mais reste calme : « on y va ! ».", "Tourne, avance, récompense trois fois de suite.", "Repars seulement quand il a soufflé."] }] },
  rappel: { n: "Le rappel en or", w: "Revenir vers toi doit être la meilleure affaire de sa journée.", m: "Friandise réservée au rappel, longe de 5 à 10 m sur harnais", c: "Il hésite ? Accroupis-toi, recule, fais-toi intéressant. Ne répète pas le mot : va le chercher tranquillement.", l: [
    { g: "Il court vers toi à chaque appel dans la maison", s: ["Choisis un mot neuf, par exemple « ici ! ».", "Appelle-le une fois depuis la pièce d'à côté.", "Il arrive : « Oui ! » et cinq petites friandises une par une.", "Laisse-le repartir. Ne l'appelle jamais pour une chose désagréable."] },
    { g: "9 rappels sur 10 au jardin, en longe", s: ["Attache la longe au harnais, jamais au collier.", "Laisse-le explorer, puis appelle quand il relève la tête.", "Il arrive : fête, friandises, puis « va » et il repart.", "Appelle peu, 5 fois au maximum, et toujours pour du bon."] },
    { g: "Il revient en longe malgré une distraction", s: ["Longe au harnais, à bonne distance d'une distraction.", "Appelle au moment où il décroche, pas au plus fort.", "Récompense fort, puis rends-lui sa liberté.", "Garde la longe des semaines, même quand ça marche."] }] },
  sauts: { n: "Quatre pattes au sol", w: "Il saute pour obtenir ton attention. On la lui donne quand il a les quatre pattes par terre.", m: "Friandises, laisse pour les visiteurs", c: "Il saute encore ? Récompense plus tôt et plus bas : la friandise arrive au sol avant qu'il décolle.", l: [
    { g: "Tu rentres dans la pièce, il reste au sol", s: ["Sors de la pièce 10 secondes et reviens calmement.", "Quatre pattes au sol : « Oui ! », friandise déposée par terre.", "Il saute : tourne-toi, bras croisés, sans parler.", "Salue-le doucement, sans l'exciter avec la voix."] },
    { g: "Un ami complice le salue sans saut", s: ["Garde-le en laisse, l'ami à 3 mètres.", "L'ami avance si ton chien reste au sol, recule s'il décolle.", "Dépose des friandises au sol pendant l'approche.", "Une caresse courte sur le poitrail, puis pause."] },
    { g: "Un visiteur entre, il reste au sol ou va sur son tapis", s: ["Avant d'ouvrir, mets la laisse et prépare les friandises.", "Demande au visiteur de l'ignorer pendant deux minutes.", "Récompense au sol tant qu'il garde les quatre pattes par terre.", "Il déborde ? Barrière ou autre pièce avec quelque chose à mâcher."] }] },
  jeu: { n: "On joue, on s'arrête", w: "Monter en excitation puis redescendre, ça s'apprend. C'est comme lui installer une pédale de frein.", m: "Deux jouets identiques, assez longs pour éloigner les dents", c: "Il ne lâche pas ? Laisse ton bout devenir mou et ennuyeux, puis présente le second jouet.", l: [
    { g: "Il lâche le jouet en moins de 3 secondes", s: ["Joue doucement avec le premier jouet, 10 secondes.", "Arrête de bouger, le jouet devient « mort ».", "Il lâche : « Oui ! » et le second jouet s'anime aussitôt.", "Ajoute « donne » juste avant de t'arrêter."] },
    { g: "Il se pose de lui-même pour relancer le jeu", s: ["Joue 15 secondes, puis « donne ».", "Garde le jouet contre toi, immobile, et attends.", "Il s'assoit ou se calme : « Oui, joue ! ».", "Il saute sur le jouet : remonte-le, attends encore."] },
    { g: "Il s'arrête net même très excité", s: ["Joue plus fort, mais 20 secondes au maximum.", "« Donne », puis attends un regard calme.", "Relance trois fois, puis finis par « cherche ».", "Reste toujours au-dessous du moment où il n'entend plus rien."] }] },
  mordille: { n: "Des dents douces", w: "Mordiller est normal, surtout chez le chiot. On lui montre où mettre ses dents.", m: "Jouets à mâcher à portée de main dans chaque pièce", c: "Souvent, un chiot qui mordille fort est un chiot trop fatigué. Propose-lui de dormir au calme.", l: [
    { g: "Il prend le jouet à la place de ta main", s: ["Bouge lentement et garde un jouet dans l'autre main.", "Ses dents touchent ta peau : immobilise-toi, sans crier.", "Il relâche : « Oui ! » et anime le jouet au sol.", "Arrête le jeu s'il insiste, puis repars plus calmement."] },
    { g: "Caresses 10 secondes sans coup de dents", s: ["Caresse 2 secondes sur le côté du cou, puis arrête.", "Bouche fermée : « Oui ! », friandise.", "Allonge petit à petit jusqu'à 10 secondes.", "S'il détourne la tête, c'est non : respecte-le."] }] },
  sonnette: { n: "Ding dong, tapis", w: "La sonnette devient le signal d'aller se poser au lieu de foncer.", m: "Un enregistrement de ta sonnette, le tapis, friandises", c: "Il explose dès le premier son ? Baisse le volume jusqu'à ce qu'il dresse juste l'oreille.", l: [
    { g: "Au son faible, il te cherche des yeux", s: ["Passe le son de la sonnette très bas.", "Aussitôt, donne trois friandises, même s'il n'a rien fait.", "Attends 20 secondes et recommence, 8 fois.", "Monte un peu le volume seulement s'il reste détendu."] },
    { g: "Au son, il va sur son tapis avec ton aide", s: ["Pose le tapis à 3 mètres de la porte.", "Fais sonner, puis guide-le vers le tapis.", "Pluie de friandises sur le tapis.", "Refais-le jusqu'à ce qu'il parte vers le tapis tout seul."] },
    { g: "Un complice sonne, il attend sur le tapis", s: ["Demande à un proche de sonner pour de vrai.", "Tapis, friandises, va ouvrir une seconde, reviens récompenser.", "Garde la laisse attachée au harnais pour la sécurité.", "Au quotidien, préviens tes visiteurs : une minute d'attente, c'est normal."] }] },
  merci: { n: "Merci, j'ai vu", w: "Il aboie pour prévenir. Si tu accuses réception, il n'a plus besoin d'insister.", m: "Friandises près de la fenêtre", c: "Il aboie toute la journée ? Cache la vue : film opaque ou rideau. Moins il répète, plus il apprend vite.", l: [
    { g: "Il revient vers toi après « merci »", s: ["Il aboie : approche calmement, regarde ce qu'il montre.", "Dis « merci » d'une voix basse, une seule fois.", "Recule de deux pas et lance quelques friandises vers toi.", "Il vient : « Oui ! », puis propose une occupation."] },
    { g: "Un ou deux aboiements, puis il vient te voir", s: ["Dis « merci » dès le premier aboiement, sans te lever.", "Il vient : grosse récompense.", "Il entend un bruit et te regarde sans aboyer : jackpot.", "Reste régulier, même quand tu es occupé."] }] },
  chiens: { n: "Je vois un chien, je te regarde", w: "L'autre chien devient une bonne nouvelle, et le signal de se tourner vers toi.", m: "Harnais, laisse de 3 m, friandises excellentes", c: "Il fixe, se raidit ou refuse de manger ? Tu es trop près. Éloigne-toi tout de suite, sans gronder.", l: [
    { g: "Il voit un chien de loin et mange tranquillement", s: ["Trouve un endroit où les chiens passent loin (50 m ou plus).", "Il regarde un chien : « Oui ! », friandise immédiate.", "Le chien disparaît : les friandises s'arrêtent.", "Reste 5 minutes au plus, puis pars sur une réussite."] },
    { g: "Il regarde le chien, puis se tourne vers toi seul", s: ["À la même distance, attends une seconde avant de dire « Oui ! ».", "Il se tourne vers toi de lui-même : « Oui ! », jackpot.", "Il reste bloqué plus de 3 secondes : éloigne-toi.", "Laisse-le renifler entre deux passages."] },
    { g: "Il croise un chien calme en restant souple", s: ["Rapproche-toi de quelques mètres, pas plus.", "Marche en courbe, jamais de face.", "Récompense à chaque regard vers toi.", "Il n'a pas à dire bonjour à tout le monde : croiser suffit."] }] },
  poursuite: { n: "Ça bouge, je reste", w: "L'instinct de poursuite ne s'efface pas. On lui apprend à te demander avant de partir.", m: "Laisse ou longe, balle, friandises", c: "Il part comme une flèche ? Le mouvement est trop rapide ou trop proche. Fais rouler plus lentement, plus loin.", l: [
    { g: "La balle roule, il te regarde", s: ["En laisse à la maison, fais rouler une balle lentement.", "Garde la laisse courte mais souple, sans à-coup.", "Il décroche et te regarde : « Oui ! », friandise.", "Une fois sur trois, « va chercher ! » : attendre permet de courir."] },
    { g: "Une personne trottine, il reste avec toi", s: ["Demande à un proche de marcher vite à 10 mètres.", "Récompense chaque regard vers toi.", "Puis la personne trottine, puis court.", "Éloigne-toi si ton chien se fige."] },
    { g: "Un vélo passe au loin, il se tourne vers toi", s: ["Installe-toi loin d'une piste cyclable, en laisse.", "Le vélo apparaît : « Oui ! », friandises pendant le passage.", "Attends ensuite qu'il se tourne vers toi seul.", "Près du gibier ou des troupeaux, garde toujours la longe."] }] },
  echange: { n: "On échange", w: "S'il sait que rendre rapporte plus, il n'a plus de raison d'avaler vite ou de se sauver.", m: "Un jouet, des friandises meilleures que ce qu'il tient", c: "Il se raidit, grogne ou avale plus vite ? N'insiste pas et ne le gronde pas : contacte un professionnel.", l: [
    { g: "Il lâche un jouet dès qu'il sent la friandise", s: ["Laisse-le prendre un jouet banal.", "Présente une friandise près de son nez.", "Il ouvre la bouche : « Oui ! », donne.", "Rends-lui le jouet : il n'a rien perdu."] },
    { g: "Il lâche au mot « donne » sans voir la friandise", s: ["Dis « donne », attends une seconde, puis montre la friandise.", "Peu à peu, garde-la cachée jusqu'à ce qu'il lâche.", "Varie les objets, du plus banal au plus précieux.", "Trois fois sur quatre, rends-lui l'objet."] }] },
  trottoir: { n: "Le trottoir piégé", w: "Tu prépares le terrain toi-même pour qu'il réussisse, avant la vraie rue.", m: "Laisse, boîte percée ou assiette sous un panier, friandises", c: "Dans les zones à risque, une muselière panier apprise en douceur protège vraiment. Il doit pouvoir haleter et boire.", l: [
    { g: "Il passe devant la boîte et te regarde", s: ["Place de la nourriture dans une boîte percée, au sol.", "Passe en laisse à 2 mètres.", "Il détourne la tête de la boîte : « Oui ! », donne mieux.", "Rapproche-toi de 50 cm à chaque réussite."] },
    { g: "Il laisse un aliment au sol pendant la balade", s: ["Dépose à l'avance trois morceaux sans danger sur ton trajet.", "Laisse courte et souple, dis « laisse » à 2 mètres.", "Il te regarde : « Oui ! », grosse récompense.", "Ramasse tout ce qui reste."] }] },
  chacun: { n: "Chacun son tour", w: "À plusieurs, l'excitation est contagieuse. Attendre son tour est un exercice à part entière.", m: "Un tapis par chien, une barrière au début", solo: 1, c: "Un chien fixe l'autre ou se raidit près de la nourriture ? Sépare-les dans deux pièces et travaille séparément.", l: [
    { g: "L'un travaille, l'autre patiente derrière la barrière", s: ["Un chien derrière une barrière avec quelque chose à lécher.", "Fais 30 secondes d'exercice facile avec l'autre.", "Échange les rôles.", "Trois tours chacun, puis repos pour tous."] },
    { g: "Chacun attend sur son tapis, sans barrière", s: ["Un tapis par chien, espacés de 2 mètres.", "Dis un prénom : lui seul reçoit la friandise.", "Récompense aussitôt celui qui a attendu.", "Garde des tours très courts et de la distance."] }] },
};

const TIPS = [
  ["Le sommeil d'abord", "Un chien adulte dort ou somnole la plus grande partie de la journée, un chiot encore plus. Un chien qui manque de repos tient beaucoup moins en place."],
  ["Laisse-le renifler", "Dix minutes de balade au rythme de son nez le détendent souvent plus qu'un long lancer de balle."],
  ["À mâcher", "Mâcher et lécher aident à redescendre. Propose un tapis à lécher ou un jouet garni après un moment fort."],
  ["Une seule difficulté", "Plus long, plus loin ou plus animé : change une seule chose à la fois."],
  ["Finis sur du facile", "Termine toujours par un exercice qu'il réussit les yeux fermés, puis laisse-le tranquille."],
  ["Trois réussites, on avance", "Deux échecs de suite ? Rends l'exercice plus simple. Ce n'est pas reculer, c'est bien doser."],
  ["Tout le monde pareil", "Écris vos mots (« laisse », « ici », « passe ») sur le frigo pour que toute la famille dise la même chose."],
  ["Un grognement est une info", "Ne le punis pas : il te dit qu'il est mal à l'aise. Éloigne-le et cherche pourquoi."],
  ["Compte ses friandises", "Prends-les sur sa ration du jour et coupe-les petites, comme un petit pois."],
  ["Moins de balle", "Les lancers à répétition font monter l'excitation. Quelques-uns, entrecoupés de pauses et de recherche, suffisent."],
  ["Les jours sans", "Orage, visite, mauvaise nuit : saute la séance et fais juste « cherche ». Demain ira mieux."],
];

const SOS = [
  ["Ne dis plus rien", "Pas de cri, pas de « non ». Souffle et relâche tes épaules."],
  ["Prends de la distance", "Tourne et éloigne-toi en courbe, jusqu'à ce qu'il puisse de nouveau te regarder. À la maison, ferme une porte entre lui et le déclencheur."],
  ["Lance « cherche »", "Éparpille une poignée de croquettes au sol. Le nez en bas, la pression descend. S'il ne mange pas, éloigne-toi encore."],
  ["Laisse-le redescendre", "Au calme, sans exercice, pendant une bonne demi-heure. La tension peut mettre des heures à retomber : garde une fin de journée facile."],
];
