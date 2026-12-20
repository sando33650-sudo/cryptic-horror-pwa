// ⚠️ SPOILERS — la salle : ce qu'on peut regarder entre deux donnes, et ce qui se dit en jouant.

// Libellés des lieux (boutons d'exploration).
export const hotspots = {
  clock: 'L’horloge',
  clock2: 'L’horloge',
  hearth: 'L’âtre',
  mort: 'Le banc',
  mort2: 'Le banc',
  mort3: 'Le banc',
  window: 'La fenêtre',
  window2: 'La fenêtre',
  dog: 'Le chien',
  dog3: 'Le chien',
  bowl: 'L’écuelle',
  litclos: 'Le lit-clos',
  mirror: 'Le miroir',
  mirror2: 'Le miroir',
  cradle: 'Le berceau',
  cradle3: 'Le berceau',
  box: 'La boîte',
  door: 'La porte',
  candle: 'Votre chandelle',
  talkM: 'Ta mère',
  talkN: 'Naïg',
  talkF: 'Ton frère',
  swap: 'Les chandelles',
  stay: 'Rester à table',
};

export const world = {
  'int.prompt': [['-', 'Avant la donne suivante, vous avez le temps d’une chose. D’une seule.', 'cam:wide']],
  'int.prompt.tu': [['-', 'Avant la donne suivante, tu as le temps d’une chose. D’une seule.', 'cam:wide']],
  'int.prompt.again': [['-', 'Une chose. Une seule.', 'cam:wide']],
  'int.prompt.last': [['-', 'Il est minuit moins peu. Tu as le temps d’une dernière chose.', 'cam:wide']],
  'int.back': [['m', 'On reprend.', 'cam:table']],

  'h.stay': [
    ['-', 'Vous restez à table. Vous regardez leurs mains ramasser les cartes.', 'cam:table'],
    ['-', 'Celles de la vieille sont sûres. Celles du garçon vont trop vite. Celles de la jeune femme s’arrêtent, parfois, à mi-chemin des vôtres.'],
  ],
  'h.stay.tu': [
    ['-', 'Tu restes à table. Tu les regardes, tous les trois, sans te cacher de les regarder.', 'cam:table'],
    ['-', 'Ils se laissent regarder. C’est une chose qu’on fait pour ceux qui partent.'],
  ],

  'h.clock': [
    ['-', 'Une horloge à gaine, arrêtée sur quatre heures dix. Le balancier pend, immobile.', 'cam:clock'],
    ['-', 'Et pourtant on entend battre. Petit, sec, régulier.', 'sfx:tick'],
    ['f', 'C’est dans la poutre. Le ver du bois. Il cogne de la tête, toujours pareil.', 'cam:f'],
    ['f', 'Le père disait : en voilà une qu’on n’arrêtera pas.', 'look:f:mort'],
    ['-', 'Il a ri, tout seul, très peu. Puis il a regardé si sa mère avait entendu.'],
  ],
  'h.clock2': [
    ['-', 'Vous retournez écouter. Cela ne vient plus de la poutre.', 'cam:clock', 'sfx:tick'],
    ['-', 'Vous posez la main à plat sur votre poitrine, pour comparer.'],
    ['-', 'Vous ne trouvez rien à comparer.', 'sfx:tickStop'],
  ],
  'h.hearth': [
    ['-', 'Près du feu, une chaise que personne n’a prise, bien qu’on manque de sièges. Une veste pliée sur le dossier. Une pipe froide.', 'cam:hearth'],
    ['n', 'C’est la place de l’aîné.', 'cam:n', 'look:n:player'],
    ['-', 'Vous tendez les mains vers la flamme, par politesse envers le feu. Il ne vous chauffe pas la figure.', 'cam:hearth'],
    ['-', 'Vous mettez cela sur le compte du froid que vous rapportez du dehors.'],
  ],
  'h.mort': [
    ['-', 'Vous approchez du banc. Le drap est du lin de la maison, raide, plié aux arêtes.', 'cam:mort'],
    ['-', 'Une main a glissé dehors, paume en l’air, à côté des cartes. Une main de vieux, large, l’ongle dur.'],
    ['-', 'La vieille la remet sous le drap sans un mot, comme on rentre une chose qui traîne.', 'sfx:cloth'],
  ],
  'h.mort2.ask': [['-', 'Le banc. Le drap dessine un front, un nez, un menton noué.', 'cam:mort']],
  'h.mort2.lift': [
    ['-', 'Vous soulevez le drap.', 'sfx:cloth'],
    ['-', 'Un vieil homme, la mâchoire nouée d’un linge. Vous ne le connaissez pas.'],
    ['-', 'Vous avez pourtant envie de lui demander pardon — ou d’attendre qu’il vous le demande. Vous ne savez pas lequel des deux.'],
    ['m', 'Recouvrez-le. Il a assez vu.', 'cam:m'],
  ],
  'h.mort2.leave': [['-', 'Vous laissez le drap. Il vous semble qu’on vous en sait gré.', 'cam:wide']],
  'h.mort3': [
    ['-', 'Tu rabats le drap toi-même.', 'cam:mort', 'sfx:cloth'],
    ['-', 'Il est petit. Tu ne te le rappelais pas si petit. Tu te rappelais une voix, une main, un pas dans la cour.'],
    ['-', 'Tu cherches ce que tu voulais lui dire. Tu t’aperçois que tu voulais seulement qu’il te voie.'],
    ['-', 'Ses cartes sont à côté de lui, à découvert. Il n’a plus que cela pour répondre.'],
  ],
  'h.window': [
    ['-', 'La vitre est noire. En mettant la main en visière, on voit la barrière, et votre charrette.', 'cam:window'],
    ['-', 'La bête est blanche, ou c’est le givre. Elle ne bouge pas. Elle ne fume pas des naseaux.'],
    ['-', 'Plus loin, le marais. Aucune autre lumière, nulle part.'],
  ],
  'h.window2': [
    ['-', 'La charrette est vide. Vous le savez sans la voir.', 'cam:window'],
    ['-', 'Vous savez aussi qu’elle ne le restera pas. Vous ne savez pas d’où vous savez cela.'],
    ['f', 'Dans la paroisse, tout le monde sait où vous êtes ce soir. C’est pour ça qu’on ne voit pas une lumière.', 'cam:f'],
  ],
  'h.dog': [
    ['-', 'Sous la table, un chien noir, vieux, le museau blanc. Vous ne l’aviez pas vu entrer.', 'cam:table', 'sfx:dog'],
    ['-', 'Il se lève, tourne une fois sur lui-même, et vient se coucher la tête sur votre pied.'],
    ['f', 'Il ne fait jamais ça.', 'cam:f'],
    ['f', 'Il hurle après tout ce qui passe la barrière. Depuis un an, il ne supporte plus personne.'],
    ['-', 'Le poids de sa tête est la chose la plus chaude de la pièce.', 'cam:table'],
  ],
  'h.dog3': [
    ['-', 'Tan. Tu te souviens de son nom avant d’avoir fini de te souvenir du tien.', 'cam:table', 'sfx:dog'],
    ['-', 'Il bat de la queue, une fois, contre la terre battue. Il n’a jamais eu besoin d’autre preuve.'],
    ['-', 'Il t’a entendu passer toute l’année. Il a hurlé chaque fois. Ce n’était pas de peur.'],
  ],
  'h.bowl': [
    ['-', 'Devant vous, depuis le début, une écuelle de lait et trois crêpes sous un linge. Personne d’autre n’est servi.', 'cam:table'],
    ['-', 'Dans toute la salle, c’est le seul vase qu’on n’ait ni vidé ni couvert.'],
    ['v', 'C’est pour lui ?'],
    ['m', 'C’est pour vous.', 'cam:m'],
    ['-', 'Vous goûtez. Cela n’a le goût de rien.'],
    ['-', 'Vous voulez dire que c’est bon. Cela ne vient pas. Vous dites merci : cela, vous le pouvez.'],
  ],
  'h.litclos': [
    ['-', 'Un lit-clos, contre le mur, portes entrouvertes. Le chêne est sculpté de roues et de cœurs.', 'cam:litclos'],
    ['-', 'Au fronton, au couteau : Y. RIOU — A. KERVELLA — 1912. Un lit de noces. Il n’a pas deux ans.'],
    ['-', 'Sur la planche du dedans, un chapeau rond à rubans, brossé. Il n’y a pas un grain de poussière dessus, et personne ne le porte.'],
  ],
  'h.mirror': [
    ['-', 'Un miroir pend au mur. On a jeté dessus un drap noir.', 'cam:mirror'],
    ['m', 'Ma mère voilait les glaces quand il y avait un mort. Pour que l’âme qui s’en va ne s’y prenne pas.', 'cam:m'],
    ['m', 'Et pour que ceux qui entrent ne s’y cherchent pas.', 'look:m:player'],
  ],
  'h.mirror2.ask': [['-', 'Le miroir, sous son drap noir. Un coin pend, à portée de main.', 'cam:mirror']],
  'h.mirror2.lift': [
    ['-', 'Vous soulevez un coin du drap.', 'sfx:cloth'],
    ['-', 'La glace montre la salle : le feu, la table, les cinq chandelles. La jeune femme. Le garçon. La vieille, qui se lève.'],
    ['-', 'Et devant la glace, là où vous vous tenez : un coin de drap noir, qui se soulève tout seul.', 'sfx:silence', 'wait:1800'],
    ['m', 'Je vous avais dit de ne pas vous y chercher.', 'cam:m'],
    ['-', 'Elle a rabattu le drap. Sa main tremble. Pas la vôtre.', 'sfx:cloth'],
  ],
  'h.mirror2.leave': [['-', 'Vous n’y touchez pas. Vous ne tenez pas à savoir ce que vous y chercheriez.', 'cam:wide']],
  'h.cradle': [
    ['-', 'Un berceau de chêne, près du feu. Le bois grince quand le pied le pousse.', 'cam:cradle', 'sfx:cradle'],
    ['-', 'Vous connaissez ce grincement. C’est celui du dehors, en plus petit.'],
    ['-', 'L’enfant ne dort pas. Il vous regarde avec le sérieux des très petits.'],
    ['n', 'Il s’appelle Yannig.', 'cam:n', 'look:n:player'],
    ['n', 'Comme son père.'],
  ],
  'h.cradle3': [
    ['n', 'Prends-le.', 'cam:cradle', 'look:n:player'],
    ['-', 'Tu dis que tu ne peux pas. Que tes mains ont fait autre chose toute l’année.'],
    ['n', 'Prends-le quand même.'],
    ['-', 'Il ne pèse rien. Il te tient un doigt. Il ne sait pas ce que tu es, et il a raison : tu es son père.'],
    ['-', 'Tu le rends avant de ne plus pouvoir.'],
  ],
  'h.box': [
    ['-', 'Vous retournez la boîte du jeu. Le fond sonne creux. Une planchette glisse.', 'cam:table', 'sfx:box'],
    ['-', 'Dessous, dans un linge : deux bouts de chandelle. L’un n’est presque plus rien. L’autre est long comme la main.'],
    ['-', 'Sur le plus court, grattée au couteau, une lettre : G. Sur le long : Y.'],
    ['-', 'Quelqu’un les a gardés un an. On ne garde pas des bouts de chandelle.'],
  ],
  'h.box.tu': [
    ['-', 'Tu retournes la boîte du jeu. Le fond sonne creux. Une planchette glisse.', 'cam:table', 'sfx:box'],
    ['-', 'Dessous, dans un linge : deux bouts de chandelle. Le plus court porte un G. Le long, un Y.'],
    ['-', 'Le long est à toi. Il était devant ton père, à minuit. Tu sais lire cela, maintenant.'],
    ['-', 'C’est Naïg qui les a gardés. On garde ce qui prouve.', 'cam:n'],
  ],
  'h.door': [
    ['-', 'La porte. La barre est remise. Au linteau, un rameau de buis ; à côté, le bénitier de faïence.', 'cam:door'],
    ['-', 'Sur le bois, à hauteur de poing, la peinture est usée à un endroit : là où l’on frappe.'],
    ['-', 'Trois marques claires. Elles ne sont pas de ce soir.'],
  ],
  'h.candle': [
    ['-', 'Votre chandelle. Elle est entière.', 'cam:table'],
    ['-', 'Celles des autres sont entaillées, crantées, mangées. Pas la vôtre.'],
    ['-', 'Vous cherchez l’ombre de vos mains sur la table. Vous cherchez un moment.'],
  ],
  'h.talkM': [
    ['m', 'Viens près du feu.', 'cam:m', 'look:m:player'],
    ['m', 'Quand tu étais petit, tu avais peur de celui qui passe. Tu te cachais dans mon tablier quand la charrette du meunier rentrait de nuit.'],
    ['m', 'Je te disais : il ne vient que pour ceux dont c’est l’heure. Je ne savais pas de qui je te parlais.'],
    ['m', 'Ne garde pas la charrette. Fais le reste comme tu l’entends. Mais un fils sans nom, je ne saurais pas le pleurer.'],
  ],
  'h.talkN': [
    ['n', 'Assieds-toi là. À ta place.', 'cam:hearth', 'look:n:player'],
    ['n', 'Tu chantais faux. Tu ne savais pas tourner une crêpe. Tu parlais aux bêtes comme à des gens, et aux gens comme à des bêtes.', 'cam:n'],
    ['n', 'Je te le dis pour que tu saches qui je veux délivrer.'],
    ['n', 'Si tu me laisses la der, ne me regarde pas partir. Regarde ton fils.', 'look:n:cradle'],
  ],
  'h.talkF.open': [
    ['f', 'Je voulais te dire.', 'cam:f', 'look:f:table'],
    ['f', 'Le jour de ton enterrement, c’est moi qui ai porté la croix devant. Le père me l’a commandé. Je l’ai portée.'],
    ['f', 'J’ai porté tout ce qu’il m’a mis dans les mains.'],
    ['-', 'Il s’arrête là. Il n’a pas levé de der : rien ne l’oblige à finir.'],
  ],
  'h.talkF.say': [
    ['v', 'Dis-le.'],
    ['-', 'Il regarde ses mains. Il les retourne, comme si la chose y était restée.', 'cam:f'],
    ['f', 'C’est moi qui ai changé les chandelles.', 'look:f:player'],
    ['f', 'Tu étais sorti chercher du bois. Il m’a regardé, il a regardé les chandelles. Il n’a même pas eu besoin de le dire.'],
    ['f', 'Personne ne me le demande au jeu. Je te le dis quand même. Ça compte, si c’est dit sans y être forcé ?'],
    ['-', 'Tu ne peux pas mentir. Tu cherches donc une réponse vraie.'],
    ['v', 'Ça compte davantage.'],
    ['f', 'Alors c’est à moi de m’asseoir en face de toi, à minuit. Pas à elles.', 'look:f:player'],
    ['-', 'Il se redresse. C’est la première fois de la nuit qu’il a l’air d’avoir son âge, et non celui qu’on lui a laissé.'],
  ],
  'h.talkF.silent': [
    ['-', 'Tu le laisses se taire. Tu n’as pas de question en main : seulement des cartes.', 'cam:f'],
    ['f', 'Garde-la, Yann. Je t’en prie.', 'look:f:player'],
    ['-', 'Il n’a pas dit quoi. Tu sais quoi.'],
  ],
  'h.talkF.atoned': [
    ['f', 'Je voulais te dire encore.', 'cam:f', 'look:f:player'],
    ['f', 'Le jour de ton enterrement, c’est moi qui ai porté la croix devant. Le père me l’a commandé. Je l’ai portée.'],
    ['f', 'C’est la dernière chose que j’ai faite pour lui. Laisse-moi m’asseoir à minuit. Ce sera la première que je ferai pour moi.'],
  ],
  'h.swap.ask': [
    ['-', 'Les chandelles. Quatre devant les places, la grosse devant le banc.', 'cam:table'],
    ['-', 'Tu sais ce qu’une main peut faire. Tu l’as vu faire. Cela ne pèse rien, une chandelle.'],
  ],
  'h.swap.done': [
    ['-', 'Tu changes deux chandelles de place.', 'sfx:candleMove'],
    ['-', 'Personne ne dit rien. Ils t’ont tous vu.', 'cam:wide'],
    ['n', 'Tu fais comme lui.', 'cam:n', 'look:n:player'],
    ['-', 'Elle ne dit pas que c’est mal. Elle dit que c’est pareil.'],
  ],
  'h.swap.leave': [
    ['-', 'Tu n’y touches pas.', 'cam:table'],
    ['-', 'Il fallait que quelqu’un, dans cette maison, n’y touche pas.'],
  ],
};

export const swapOptions = {
  '1-2': 'Celle de Fañch et celle de ta mère',
  '1-3': 'Celle de Fañch et celle de Naïg',
  '2-3': 'Celle de ta mère et celle de Naïg',
  none: 'Ne pas y toucher',
};

// Répliques lancées pendant le jeu (une ligne, non bloquante). Clé → liste de variantes.
export const barks = {
  'mort.trick': [
    ['f', 'Il prend.'],
    ['m', 'Le Mort lève.'],
    ['-', 'La vieille ramasse la levée et la pousse vers le banc.'],
    ['f', 'Encore lui.'],
  ],
  'mort.lead': [
    ['m', 'Le Mort entame. De sa plus forte.'],
    ['-', 'Elle retourne la carte du mort sans regarder le banc.'],
  ],
  'cut': [
    ['f', 'Il coupe.'],
    ['-', 'Un atout tombe sur la levée.'],
  ],
  'naig.seek.first': [
    ['m', 'Tu avais de quoi passer dessous, Naïg.'],
  ],
  'naig.seek.reply': [['n', 'Je l’ai vu.']],
  'marjan.block': [
    ['n', 'Vous n’aviez pas à la prendre, Marjan.', 'cam:n', 'label:m:name'],
  ],
  'marjan.block.reply': [['m', 'Elle était à prendre.']],
  'fanch.push': [
    ['f', 'Pardon, monsieur.'],
  ],
  'fanch.push.after': [['-', 'Il ne s’excuse pas d’avoir bien joué. Il s’excuse d’autre chose.']],
  'swap.feed': [
    ['-', 'Une forte carte, donnée au Mort. Une petite, reprise. On le nourrit.'],
  ],
  'swap.rob': [
    ['-', 'On vient de reprendre au Mort sa meilleure carte, contre une petite.'],
  ],
  'swap.rob.naig': [['n', 'Il n’en a plus l’usage.']],
  'tell.hum': [['-', 'Elle ne fredonne plus.']],
  'tell.drum': [['-', 'Les doigts du garçon tambourinent sur le bois.']],
  'tell.lips': [['-', 'Les lèvres de la vieille remuent sans bruit.']],
  'tell.drum.tu': [['-', 'Les doigts de Fañch tambourinent sur le bois.']],
  'tell.lips.tu': [['-', 'Les lèvres de ta mère remuent sans bruit.']],
  // Quand le joueur tarde : chaque ligne doit pouvoir se lire seule. « idle » avant le nom, « idle.tu » après.
  'idle': [
    ['m', 'Prenez votre temps. La nuit est longue.'],
    ['-', 'Le feu claque. On vous attend sans vous presser.'],
    ['f', 'On n’a pas toute la nuit.'],
  ],
  'idle.tu': [
    ['n', 'Prends ton temps. C’est tout ce qui nous reste.'],
    ['-', 'Ils attendent. Ils t’ont attendu un an.'],
  ],
  'der.player': [['m', 'La der est à vous.']],
  'der.player.tu': [['m', 'La der est à toi.']],
  'der.mort': [['m', 'La der est au Mort.']],
  'der.1': [['m', 'La der est à Fañch.']],
  'der.2': [['m', 'La der est à moi.']],
  'der.3': [['m', 'La der est à Naïg.']],
  'breton.tav': [['m', 'Tav.', 'br']],
  'breton.pray': [['m', 'Doué da bardono d’an Anaon…', 'br']],
  'axle': [['-', 'Dehors, l’essieu.']],
  'cradle': [['-', 'Le berceau grince. Ou ce n’est pas le berceau.']],
  'act3.scramble': [
    ['m', 'Laisse-la-moi, Naïg.'],
    ['n', 'Prenez-la si vous pouvez.'],
  ],
};

// Traductions des paroles bretonnes (affichées seulement dans « Relire les dits », après la fin).
export const breton = {
  'Tav.': 'Tais-toi.',
  'Piou zo azé ?': 'Qui est là ?',
  'Doué da bardono d’an Anaon…': 'Dieu pardonne aux âmes des défunts…',
  'Heman zo eun Anko drouk.': 'Celui-ci est un Ankou méchant.',
  mamm: 'mère',
  gwerz: 'complainte',
  Anaon: 'le peuple des âmes défuntes',
};
