// ⚠️ SPOILERS MAJEURS — les cinq fins, l'épilogue et ce qui reste après.
// 'c' = carton (texte seul, centré, sur fond noir).

export const endings = {
  // ───────────────────────────── LE MORT LÈVE LA DER ─────────────────────────────
  'end.mort': [
    ['@', '', 'cam:mort', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est au Mort.', 'look:m:mort'],
    ['-', 'Sous le drap, rien n’a bougé. Et pourtant ton père est debout à côté du banc. Tu le vois. Tu vois aussi que tu es le seul à le voir.'],
    ['-', 'Il regarde ses mains. Il les compte. Puis il ramasse ses quatre cartes, une à une, et il les compte aussi.'],
    ['-', 'Pour gagner la porte, il doit passer près de toi. Il passe au large, comme on contourne un créancier.'],
    ['v', 'Père.'],
    ['-', 'Il s’arrête. Il attend le reproche. Tu t’aperçois que tu n’en as pas : il faudrait, pour cela, que tu lui doives encore quelque chose.'],
    ['-', 'Il attend encore un peu. Ce qu’il espérait, ce n’était peut-être pas le reproche.'],
    ['-', 'La barre de la porte n’a pas bougé. Il est dehors.', 'cam:wide'],
    ['@', '', 'sfx:stones', 'wait:1200'],
    ['-', 'Dans la cour, un fracas de pierres qu’on décharge. Puis l’essieu, qui prend son poids, et s’éloigne. Lentement : il compte ses pas.', 'sfx:axleAway'],
    ['f', 'Il a dit qu’il viendrait me chercher le premier.', 'cam:f', 'look:f:door'],
    ['m', 'Cette nuit, il ne prend personne. C’est la règle. Tais-toi et vis.', 'cam:m', 'look:m:f'],
    ['-', 'Personne ne s’en va cette nuit. Tu as regardé les chandelles : elles brûlent toutes.', 'cam:table'],
  ],

  // ───────────────────────────── LE VEILLEUR GARDE LA CHARRETTE ─────────────────────────────
  'end.veilleur': [
    ['@', '', 'cam:table', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est au Veilleur.', 'cam:m', 'look:m:player'],
    ['-', 'Elle n’a pas dit : à toi. Elle n’a pas dit : à mon fils. Elle a déjà commencé.'],
    ['n', 'Tu l’as fait exprès.', 'cam:n', 'look:n:player'],
    ['v', 'Oui.'],
    ['-', 'Tu ne peux pas mentir. Cela aura servi au moins à cela.'],
    ['-', 'Personne ne s’en va cette nuit. Tu as regardé les chandelles : elles brûlent toutes. C’est toi qui l’as voulu.', 'cam:table'],
    ['f', 'Merci.', 'cam:f', 'look:f:table'],
    ['-', 'Il l’a dit à la table. Il n’a pas pu te le dire à toi.'],
    ['-', 'Tu te lèves. La chaise ne fait pas de bruit.', 'cam:wide'],
  ],
  'end.veilleur.self': [
    ['-', 'Ton nom, tu l’avais retrouvé seul. Tu le perdras seul, le long des chemins. C’est plus long.'],
  ],
  'end.veilleur.told': [
    ['-', 'Le nom qu’elle t’avait rendu, tu le lui laisses. Elle le gardera mieux que toi.', 'cam:n'],
  ],
  'end.veilleur.held': [
    ['-', 'Tu passes devant le berceau. Tu as tenu ton fils une fois : cela, la charrette mettra longtemps à l’user.', 'cam:cradle'],
  ],
  'end.veilleur.out': [
    ['n', 'Yann.', 'cam:n', 'look:n:player'],
    ['-', 'Tu te retournes. Tu sais encore que c’est à toi qu’on parle.'],
    ['n', 'Je jouerai encore l’an prochain. Et l’autre après. Je ne sais pas faire autrement.'],
    ['-', 'La barre se lève. Le froid n’entre pas avec vous : il sort.', 'cam:door', 'sfx:bar'],
    ['-', 'Le chien vous a suivi jusqu’à la barrière. Il s’assoit là. Il n’ira pas plus loin, et il ne rentrera pas.', 'cam:far', 'sfx:dog'],
    ['-', 'La bête blanche se remet en marche sans qu’on lui dise rien.', 'sfx:axleAway'],
    ['-', 'Vous marchez à côté d’une charrette, sur un chemin creux. Vous ne savez plus depuis quand.', 'cam:black', 'music:road'],
    ['-', 'Derrière, entre les talus, une fenêtre éclairée. Vous ne vous demandez pas à qui elle est.'],
  ],

  // ───────────────────────────── NAÏG ─────────────────────────────
  'end.3': [
    ['@', '', 'cam:n', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est à Naïg.', 'look:m:n'],
    ['-', 'Ta mère l’a dit d’une voix qu’elle n’avait pas eue de la soirée : une voix de femme, et non de règle.'],
    ['-', 'Naïg pose ses cartes. Elle croise les bras sur la table, elle y couche la tête, de côté, vers toi. Comme quelqu’un qui a sommeil.', 'look:n:player'],
    ['-', 'Puis elle est debout près de ta chaise, et elle est encore couchée sur ses bras. Tu connais cela. Tes mains l’ont fait vingt-trois fois à d’autres.'],
    ['n', 'Donne.'],
    ['-', 'Tu n’as rien dans les mains. Tu lui donnes pourtant quelque chose, et tes mains en sont plus légères.'],
    ['-', 'Ta mère est déjà levée. Elle sait ce qu’on fait d’un corps : elle l’a trop fait.', 'cam:m'],
    ['@', '', 'sfx:baby'],
    ['-', 'Dans le berceau, l’enfant s’est réveillé. Personne, cette fois, ne le calme en passant derrière toi.', 'cam:cradle'],
    ['-', 'C’est Fañch qui le prend, mal, comme on porte un pain trop chaud. L’enfant se tait, par surprise.', 'cam:f', 'sfx:babyStop'],
    ['n', 'Ne m’attends pas trop près du seuil. Je te chercherai.', 'cam:n', 'look:n:player'],
    ['n', 'J’oublierai mon nom, et le tien. Pas l’air.'],
    ['-', 'Elle est dehors. On entend l’essieu, et par-dessus, très bas, une complainte chantée faux.', 'cam:wide', 'sfx:axleAway', 'music:hum'],
  ],

  // ───────────────────────────── FAÑCH ─────────────────────────────
  'end.1.afraid': [
    ['@', '', 'cam:f', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est…', 'look:m:f'],
    ['-', 'Elle ne finit pas. C’est la seule fois de la nuit qu’elle ne dit pas la règle.'],
    ['f', 'Non. Non, Yann, j’ai — il me l’a commandé, j’avais —', 'look:f:player'],
    ['-', 'Il se lève pour gagner la porte, et il reste assis. Il est debout, et il se voit assis, la joue sur ses cartes.'],
    ['-', 'Il a dix-neuf ans. Il a l’air d’un garçon qu’on appelle au tableau.'],
    ['-', 'Le cri de ta mère, tu ne l’avais jamais entendu. Tu n’étais plus là pour l’entendre, l’an dernier.', 'cam:m', 'sfx:cry'],
    ['-', 'Tu as joué pour cela. Carte après carte, à découvert. Tu le sais, et il le sait.', 'cam:f'],
    ['f', 'Comment on fait ?', 'look:f:player'],
    ['v', 'On marche à côté. La bête sait.'],
    ['-', 'Tu lui donnes ce que tu avais dans les mains. Il le prend comme il a pris tout ce qu’on lui a mis dans les mains.'],
    ['-', 'Il est dehors. L’essieu s’éloigne par à-coups : il ne sait pas encore marcher à ce pas-là.', 'cam:wide', 'sfx:axleAway'],
  ],
  'end.1.atoned': [
    ['@', '', 'cam:f', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est…', 'look:m:f'],
    ['-', 'Elle ne finit pas. C’est la seule fois de la nuit qu’elle ne dit pas la règle.'],
    ['f', 'À moi, mamm. Dis-le. Elle est à moi.', 'look:f:m'],
    ['-', 'Il pose ses deux mains à plat sur la table. Elles ne tremblent plus. Puis il est debout, et il se voit assis, la joue sur ses cartes.'],
    ['-', 'Il a dix-neuf ans. Il regarde son propre dos comme on regarde un frère cadet.'],
    ['-', 'Le cri de ta mère, tu ne l’avais jamais entendu. Tu n’étais plus là pour l’entendre, l’an dernier.', 'cam:m', 'sfx:cry'],
    ['f', 'C’est dit, et fait.', 'cam:f', 'look:f:player'],
    ['f', 'Comment on fait ?'],
    ['v', 'On marche à côté. La bête sait.'],
    ['-', 'Tu lui donnes ce que tu avais dans les mains. Il le prend. Pour la première fois, c’est lui qui l’a demandé.'],
    ['-', 'Il est dehors. L’essieu s’éloigne par à-coups : il ne sait pas encore marcher à ce pas-là.', 'cam:wide', 'sfx:axleAway'],
  ],

  // ───────────────────────────── MARJAN ─────────────────────────────
  'end.2': [
    ['@', '', 'cam:m', 'sfx:silence', 'wait:1600'],
    ['m', 'La der est à moi.', 'look:m:player'],
    ['-', 'Elle l’a dit comme elle a dit toutes les autres. Elle range ses cartes en un tas bien carré.'],
    ['m', 'Naïg. La clef de l’armoire est sous la Vierge. Il reste du blé noir pour l’hiver. Le drap de noces est pour toi. Et qu’on ne me couche pas à côté de lui.', 'look:m:n'],
    ['n', 'Marjan —', 'cam:n'],
    ['m', 'Tav. Laisse-moi faire une chose dans ma vie sans demander.', 'cam:m'],
    ['-', 'Elle se tient droite. Au dernier coup, elle est debout près de toi, et elle est encore assise, droite, les yeux ouverts.'],
    ['m', 'Donne, mon fils. Tu as assez porté.', 'look:m:player'],
    ['-', 'Tu lui donnes ce que tu avais dans les mains. Elle le prend comme elle a pris tous les fardeaux de cette maison : sans regarder ce que c’est.'],
    ['-', 'En passant, elle s’arrête devant le banc. Elle regarde longtemps ce qui est sous le drap.', 'cam:mort'],
    ['m', 'Toi, tu attendras qu’on vienne. Ce ne sera pas moi.'],
    ['-', 'Elle est dehors. L’essieu s’éloigne d’un train égal. Elle a toujours su mener une bête.', 'cam:wide', 'sfx:axleAway'],
    ['-', 'Fañch et Naïg restent debout, de chaque côté d’une chaise où ta mère est assise, droite.', 'cam:m'],
  ],
  'end.2.confessed': [
    ['-', 'Elle t’avait dit, cette nuit, ce qu’elle avait vu et tu. Elle ne te devait plus de dit. Elle a payé autre chose.'],
  ],

  // ───────────────────────────── CELUI QUI EST DÉLIVRÉ ─────────────────────────────
  'end.release': [
    ['-', 'Tu te lèves. Rien ne te retient à la chaise du bout.', 'cam:wide', 'music:release'],
    ['-', 'Tu n’as plus froid. Tu ne savais pas que tu avais eu froid toute l’année.'],
  ],
  'end.release.held': [
    ['-', 'Tu emportes un poids contre toi : pas plus lourd qu’un doigt serré autour du tien.', 'cam:cradle'],
  ],
  'end.release.notheld': [
    ['-', 'Tu passes devant le berceau. L’enfant dort. Tu ne le réveilles pas.', 'cam:cradle'],
  ],
  'end.release.dog': [
    ['-', 'Le chien te suit jusqu’à la porte, et s’y couche en travers. Il n’a plus à hurler.', 'sfx:dog'],
  ],
  'end.release.naigStays': [
    ['n', 'Attends-moi. Pas longtemps : toute une vie.', 'cam:n', 'look:n:player'],
  ],
  'end.release.naigLaughs': [
    ['-', 'Elle a presque ri. Tu ne l’avais pas entendue rire depuis un an.'],
  ],
  'end.release.out': [
    ['-', 'La porte. Tu n’as pas besoin de lever la barre.', 'cam:door'],
    ['-', 'Dehors, il n’y a plus de charrette à la barrière. Il y a le chemin creux, et au bout, pour la première fois, autre chose que le marais.', 'cam:far'],
    ['-', 'Tu ne sais pas ce que c’est. Personne n’est revenu le dire.'],
    ['-', 'Tu y vas.', 'cam:black', 'wait:1800'],
  ],

  // ───────────────────────────── ÉPILOGUE ─────────────────────────────
  'epi.head': [
    ['@', '', 'cam:black', 'music:epilogue', 'wait:2200'],
    ['c', '1914'],
    ['c', 'On porte Goulven Riou en terre le vendredi 2 janvier. Il gèle. Peu de monde.'],
  ],
  'epi.head.1': [
    ['@', '', 'cam:black', 'music:epilogue', 'wait:2200'],
    ['c', '1914'],
    ['c', 'Le vendredi 2 janvier, on porte en terre Goulven Riou et son fils Fañch, dans la même fosse. Il gèle.'],
  ],
  'epi.head.2': [
    ['@', '', 'cam:black', 'music:epilogue', 'wait:2200'],
    ['c', '1914'],
    ['c', 'Le vendredi 2 janvier, on porte en terre Goulven Riou et sa femme Marjan. On ne les a pas mis côte à côte : elle l’avait demandé.'],
  ],
  'epi.head.3': [
    ['@', '', 'cam:black', 'music:epilogue', 'wait:2200'],
    ['c', '1914'],
    ['c', 'Le vendredi 2 janvier, on porte en terre Goulven Riou. Le samedi, sa bru, Naïg, à côté de son mari.'],
  ],
  'epi.tocsin': [
    ['c', 'Le samedi 1ᵉʳ août, en fin d’après-midi, le tocsin sonne au bourg. On l’entend jusqu’à Kerzu.'],
  ],
  'epi.fanch.leaves': [
    ['c', 'Fañch Riou, classe 1914, part en septembre. Au tournant de la route, il se retourne pour voir encore la cheminée de la maison. Les vieux disent qu’il ne faut pas.'],
  ],
  'epi.mort': [
    ['c', 'Cette année-là, dans la paroisse, on meurt plus que de coutume. Les gens disent de l’Ankou : « Heman zo eun Anko drouk. » Celui-ci est un Ankou méchant.'],
    ['c', 'On dit aussi qu’il compte tout.'],
    ['c', 'Il avait promis à son fils de venir le chercher le premier. Il a jusqu’au dernier soir de l’an.'],
  ],
  'epi.veilleur': [
    ['c', 'Cette année-là, dans la paroisse, on meurt plus que de coutume. Mais les gens disent que l’Ankou de 1914 a la main douce.'],
    ['c', 'Ils disent qu’il s’arrête parfois devant une ferme, au bord du marais, sans y entrer. Le chien hurle. Une femme sort sur le seuil et attend qu’il reparte.'],
    ['c', 'Personne ne sait plus son nom. Elle, si.'],
  ],
  'epi.3': [
    ['c', 'Cette année-là, dans la paroisse, on meurt plus que de coutume. Ceux qui s’en vont, disent les gens, entendent d’abord une femme qui chante faux.'],
    ['c', 'À Kerzu, une vieille élève un enfant qui ne va jamais vers les étrangers.'],
    ['c', 'Elle a jusqu’au dernier soir de l’an pour ne pas avoir à venir chercher son beau-frère.'],
  ],
  'epi.1': [
    ['c', 'Ils sont onze, de la paroisse, à partir en septembre avec la classe 1914. Fañch Riou n’est pas du nombre.'],
    ['c', 'Il est déjà sur les chemins quand ils y arrivent. Il les connaît tous. Il avait dit : doucement.'],
  ],
  'epi.1.afraid': [
    ['c', 'Ils sont onze, de la paroisse, à partir en septembre avec la classe 1914. Fañch Riou n’est pas du nombre.'],
    ['c', 'Il est déjà sur les chemins quand ils y arrivent. Il les connaît tous. On ne sait pas s’il a fini d’avoir peur.'],
  ],
  'epi.2': [
    ['c', 'Cette année-là, dans la paroisse, on meurt plus que de coutume. Ceux qui s’en vont, disent les gens, s’entendent appeler par leur nom de baptême, comme on appelle pour la soupe.'],
    ['c', 'Elle a jusqu’au dernier soir de l’an pour ne pas avoir à appeler son dernier fils.'],
  ],
  'epi.yannig': [
    ['c', 'Yannig Riou a six mois. Il ne se souviendra de rien de tout cela.'],
  ],
  'epi.yannig.held': [
    ['c', 'Yannig Riou a six mois. Il ne se souviendra de rien de tout cela — sauf, peut-être, d’un doigt.'],
  ],
  'epi.swapped': [
    ['c', 'Dans la boîte du jeu, sous le fond, il y a maintenant quatre bouts de chandelle.'],
  ],
  'epi.end': [
    ['@', '', 'wait:2600'],
    ['c', 'La Dernière Levée'],
    ['@', '', 'wait:1800'],
  ],
};

// Dernière ligne de chaque fin : elle reste à l'écran-titre.
export const epitaphs = {
  mort: 'Cette nuit-là, personne ne s’en est allé. C’est après qu’il a fallu compter.',
  veilleur: 'Il y a toujours une fenêtre éclairée. Il ne sait plus à qui elle est.',
  1: 'On marche à côté. La bête sait.',
  2: 'Elle n’a pas regardé ce que c’était. Elle l’a pris.',
  3: 'Elle a oublié son nom. Pas l’air.',
};

// « Un an après » : ne s'affiche que si l'on revient un 31 décembre ou un 1ᵉʳ janvier.
export const codas = {
  mort: [
    ['c', 'Un an après.'],
    ['c', '31 décembre 1914. À Kerzu, on ne joue pas la Veille. Il n’y a pas de mort sur le banc : il y en a trop ailleurs, qu’on n’a pas rendus.'],
    ['c', 'À minuit, une charrette s’arrête à la barrière. On l’entend décharger ses pierres. Personne ne frappe.'],
    ['c', 'Elle repart. On ne sait pas qui la mène à présent.'],
  ],
  veilleur: [
    ['c', 'Un an après.'],
    ['c', '31 décembre 1914. À Kerzu, on ne joue pas la Veille. Il n’y a pas de mort sur le banc : il y en a trop ailleurs, qu’on n’a pas rendus.'],
    ['c', 'Naïg a quand même tiré la chaise du bout, et posé l’écuelle de lait.'],
    ['c', 'À minuit, le chien s’est levé, il a tourné une fois sur lui-même, et il s’est recouché la tête sur rien.'],
  ],
  1: [
    ['c', 'Un an après.'],
    ['c', '31 décembre 1914. À Kerzu, deux femmes et un enfant. Il n’y a pas de mort sur le banc, et l’on n’est pas quatre.'],
    ['c', 'À minuit, trois coups à la porte. Ta mère a levé la barre avant que Naïg ait pu la retenir.'],
    ['c', 'Il n’y avait personne. Sur le seuil, quelqu’un avait posé du bois pour la nuit.'],
  ],
  2: [
    ['c', 'Un an après.'],
    ['c', '31 décembre 1914. À Kerzu, une femme et un enfant. Fañch a écrit du dépôt : il a froid, il mange, il ne dit rien d’autre.'],
    ['c', 'À minuit, Naïg a entendu l’essieu ralentir devant la barrière, puis reprendre.'],
    ['c', 'Le matin, la clef de l’armoire n’était plus sous la Vierge, mais sur la table, bien en vue. Comme pour quelqu’un qui cherche mal.'],
  ],
  3: [
    ['c', 'Un an après.'],
    ['c', '31 décembre 1914. À Kerzu, une vieille et un enfant qui marche. Il n’y a pas de mort sur le banc.'],
    ['c', 'À minuit, l’enfant s’est levé tout seul. Il est allé à la porte et il a tendu la main, comme il fait pour ceux qu’il connaît.'],
    ['c', 'Dehors, quelqu’un chantait faux. Puis plus rien : le dernier soir de l’an, on rend la charrette.'],
  ],
};
