// ⚠️ SPOILERS — texte intégral de la veillée (prologue, actes, souvenir, minuit).
//
// Format d'un passage : tableau de lignes [locuteur, texte, ...indications].
//   '-'  narration            'm' la mère (Marjan)      'n' la veuve (Naïg)
//   'f'  le frère (Fañch)     'v' ce que dit le joueur  'l' le Veilleur d'autrefois
//   'x'  parole de règle      '@' ligne d'indications seule (pas de texte)
// Indications : 'cam:…', 'look:qui:cible', 'sfx:…', 'light:…', 'label:qui:état', 'wait:ms', 'music:…'
// {tu|vous} : forme choisie selon que le Veilleur a été nommé ou non.

export const story = {
  // ───────────────────────────── PROLOGUE ─────────────────────────────
  'pro.road': [
    ['@', '', 'cam:black', 'music:road'],
    ['-', 'Trente et un décembre. La nuit est tombée depuis longtemps.'],
    ['-', 'Vous marchez à côté d’une charrette, sur un chemin creux. Vous ne savez plus depuis quand.'],
    ['-', 'Vous ne vous demandez pas d’où vous venez. C’est à peine si vous remarquez que vous ne vous le demandez pas.'],
    ['-', 'Devant, entre les talus, une fenêtre éclairée. La seule du pays.', 'cam:far'],
    ['-', 'Vous laissez la charrette à la barrière. La bête ne bronche pas.', 'sfx:axle'],
    ['-', 'Derrière la porte, quelqu’un récite à mi-voix. On ne distingue pas les mots.', 'cam:door', 'sfx:murmur'],
  ],
  'pro.knock1': [['-', 'La voix s’est tue.', 'sfx:murmurStop']],
  'pro.knock2': [
    ['-', 'Un banc qu’on repousse.'],
    ['f', 'Piou zo azé ?', 'br'],
    ['-', 'Une voix de garçon, derrière le bois. Vous comprenez qu’on vous demande qui est là. Vous cherchez quoi répondre.'],
  ],
  'pro.knock3': [
    ['-', 'Trois coups. Vous n’aviez pas décidé d’en frapper trois. C’est toute votre réponse.'],
    ['-', 'On lève une barre.', 'sfx:bar'],
  ],
  'pro.enter': [
    ['@', '', 'cam:room', 'music:room', 'label:m:old'],
    ['m', 'On vous attendait plus tard.', 'look:m:player'],
    ['m', 'Entrez. Ne restez pas sur le seuil : le froid entre avec vous.'],
    ['-', 'Une salle basse, en terre battue. Un feu. Contre le mur du fond, sur un banc, une forme sous un drap, un cierge à la tête, un brin de buis dans une assiette.', 'cam:wide'],
    ['-', 'Une jeune femme en noir, qui berce du pied sans vous quitter des yeux.', 'cam:n', 'look:n:player', 'label:n:young'],
    ['-', 'Un garçon, debout, qui ne sait pas quoi faire de ses mains.', 'cam:f', 'label:f:boy'],
    ['f', 'Je… je remets la barre, mamm ?'],
    ['m', 'Remets la barre.', 'label:m:mother'],
    ['-', 'Derrière vous, le bois retombe dans ses ferrures.', 'sfx:bar'],
    ['m', 'Asseyez-vous là.', 'cam:table'],
    ['-', 'La chaise du bout, dos à la porte. On dirait qu’elle était tirée d’avance.'],
    ['-', 'Sur la table, cinq chandelles. Quatre devant les places. La cinquième, plus grosse, devant le banc.'],
    ['-', 'Personne ne vous a demandé votre nom.'],
    ['m', 'C’est mon homme qui est là-dessous. Il a passé avant-hier. On le porte en terre vendredi.', 'cam:mort', 'look:m:mort'],
    ['m', 'Chez nous, le dernier soir de l’an, on ne laisse pas un mort seul, et on ne le veille pas les mains vides. On joue la Veille.', 'cam:m', 'look:m:player'],
    ['m', 'Il faut être quatre.'],
    ['f', 'Vous ferez le quatrième, monsieur. Si ça ne vous… enfin. Vous ferez le quatrième.', 'cam:f', 'look:f:table'],
  ],
  'pro.reply.know': [
    ['v', 'Je ne connais pas ce jeu.'],
    ['m', 'Personne ne le connaît avant de s’asseoir.', 'cam:m'],
  ],
  'pro.reply.refuse': [
    ['v', 'Et si je refuse ?'],
    ['m', 'On ne refuse pas. Pas ce soir.', 'cam:m'],
    ['-', 'Elle l’a dit sans menace, comme on dit l’heure.'],
  ],
  'pro.reply.silent': [
    ['-', 'Vous ne dites rien.'],
    ['n', 'Il ne dit rien.', 'cam:n', 'look:n:player'],
    ['m', 'Laisse.', 'look:m:n'],
  ],
  'pro.box': [
    ['-', 'La vieille pose devant vous une boîte de bois noir, grande comme un missel.', 'cam:table', 'sfx:box'],
    ['m', 'La boîte du jeu. Les règles sont dans le couvercle. C’est écrit par ceux d’avant.'],
    ['m', 'Vous pourrez l’ouvrir quand vous voudrez. Personne ne vous dira que vous trichez.'],
    ['m', 'D’abord une petite, pour rire. Trois cartes. Après, on jouera pour de bon.'],
  ],

  // ───────────────────────────── DONNE POUR RIRE ─────────────────────────────
  'tut.deal': [
    ['m', 'Trente-deux cartes. Quatre couleurs : les épis, les clefs, les cloches, les chandelles. Du sept à l’as.', 'cam:table'],
    ['m', 'Lui, là, il joue aussi. On lui donne ses cartes à découvert : il n’a plus rien à cacher.', 'look:m:mort'],
    ['f', 'C’est le Mort. Enfin — au jeu, on dit « le Mort ». C’est sa place.', 'look:f:mort'],
    ['m', 'La retourne fait l’atout. Ce soir, pour commencer : les cloches. L’atout prend tout le reste.'],
  ],
  'tut.t1': [
    ['m', 'Naïg entame.', 'label:n:name', 'look:m:n'],
    ['m', 'On fournit : si l’on a de la couleur demandée, on en joue. Vous avez un épi. Jouez-le.'],
  ],
  'tut.t1.mort': [
    ['m', 'Le Mort parle en dernier. Il lève s’il peut, au plus juste. S’il ne peut pas, il donne sa plus petite.'],
    ['-', 'C’est elle qui retourne la carte du mort. Elle le fait sans regarder le banc.'],
  ],
  'tut.t2': [
    ['m', 'Qui lève entame. Et quand le Mort entame, il entame de sa plus forte.'],
    ['f', 'Il a toujours fait comme ça. Même avant.', 'look:f:mort'],
    ['m', 'Fañch.', 'label:f:name', 'look:m:f'],
    ['m', 'Vous n’avez pas de clef. Alors vous coupez à l’atout, ou vous jetez une autre carte. Rien ne vous oblige.', 'look:m:player'],
  ],
  'tut.t3': [
    ['m', 'La dernière. On l’appelle la der.'],
    ['m', 'Il n’y a qu’elle qui compte.'],
  ],
  'tut.der': [
    ['-', 'La levée est pour vous.', 'cam:table'],
    ['f', 'Vous avez levé la der.', 'look:f:player'],
    ['m', 'Pour de bon, je vous ôterais un cran.', 'cam:m', 'sfx:knife'],
    ['-', 'Elle a posé un couteau à côté de votre chandelle. La cire est marquée de traits, comme une règle.'],
    ['m', 'Et vous devriez un dit.'],
    ['v', 'Un dit ?'],
    ['m', 'Une chose vraie. À celui qui lève la der, on pose une question, et il doit la vérité. C’est tout le jeu.'],
    ['f', 'Et à minuit, la plus courte chandelle a son compte.', 'cam:f'],
    ['m', 'Fañch.', 'look:m:f'],
    ['f', 'C’est dans la boîte, mamm. C’est écrit.'],
  ],
  'tut.count': [
    ['v', 'Son compte de quoi ?'],
    ['m', 'Son compte.', 'cam:m', 'look:m:player'],
  ],
  'tut.count.skip': [['-', 'Vous ne demandez pas le compte de quoi. Personne ne vous le dit.']],
  'tut.v1.ask': [
    ['m', 'Pour rire, vous devez le dit quand même. Ça s’apprend aussi.', 'cam:m'],
    ['m', 'D’où venez-vous ?'],
  ],
  'tut.v1.road': [
    ['v', 'Par le chemin creux.'],
    ['f', 'Il n’y a que le marais, au bout du chemin creux.', 'cam:f'],
    ['m', 'Il a répondu.', 'look:m:f'],
  ],
  'tut.v1.far': [
    ['v', 'De loin.'],
    ['n', 'De bien loin ?', 'cam:n', 'look:n:player'],
    ['-', 'Vous cherchez.'],
    ['v', 'Je ne sais pas le dire en lieues.'],
  ],
  'tut.v1.forgot': [
    ['v', 'Je ne sais plus.'],
    ['-', 'C’est vrai. Vous attendez qu’ils s’en étonnent.'],
    ['-', 'Personne ne s’en étonne.', 'look:n:table'],
  ],
  'tut.end': [
    ['m', 'C’est un dit. Bien.', 'cam:m'],
    ['m', 'Maintenant on joue. Six cartes. Fañch, à toi de donner.', 'cam:table'],
  ],

  // ───────────────────────────── ACTE I ─────────────────────────────
  'd1.open': [
    ['-', 'Le garçon bat les cartes trop longtemps.', 'cam:f'],
    ['m', 'Six à chacun, six au Mort. La trente-deuxième dort.', 'cam:table'],
    ['-', 'Une carte reste, face contre le bois. Personne ne la regarde.'],
    ['m', 'Et le donneur fait la part du Mort : il lui donne une carte, il lui en reprend une. Devant tout le monde.'],
  ],
  'd2.open': [
    ['-', 'La jeune femme s’est mise à fredonner, très bas, sans paroles. Son pied n’a pas cessé de bercer.', 'cam:n', 'music:hum'],
    ['-', 'Vous connaissez cet air. Non : vous croyez que vous allez le connaître.'],
    ['m', 'À moi de donner.', 'cam:table'],
  ],
  'd3.open': [
    ['@', '', 'sfx:axle', 'cam:wide'],
    ['-', 'Dehors, quelque chose a grincé. Long, puis court. Un essieu qui a soif.'],
    ['-', 'Le garçon a tourné la tête vers la porte. Pas les femmes.', 'look:f:door'],
    ['f', 'C’est votre bête qui s’impatiente.', 'cam:f', 'look:f:player'],
    ['-', 'Vous n’avez rien entendu qui ressemble à une bête.'],
    ['n', 'À moi.', 'cam:table'],
  ],
  'act1.end': [
    ['@', '', 'sfx:bell10', 'cam:wide', 'wait:1200'],
    ['-', 'Au loin, le clocher du bourg compte dix coups. Le vent les apporte un par un.'],
    ['@', '', 'sfx:baby'],
    ['-', 'Dans le berceau, l’enfant s’est mis à pleurer.', 'cam:cradle'],
    ['-', 'La jeune femme le prend, le promène. En passant derrière vous, elle ralentit.', 'cam:n'],
    ['@', '', 'sfx:babyStop'],
    ['-', 'L’enfant s’est tu. Par-dessus l’épaule de sa mère, il vous regarde. Il tend la main.'],
    ['n', 'Il ne va jamais vers les étrangers.', 'look:n:player'],
    ['m', 'Recouche-le, Naïg.', 'cam:m', 'look:m:n'],
    ['-', 'Elle le recouche. Elle ne vous a pas quitté des yeux.', 'cam:n'],
  ],

  // ───────────────────────────── ACTE II ─────────────────────────────
  'd4.open': [
    ['m', 'À vous de donner. Et de faire la part du Mort.', 'cam:m', 'look:m:player'],
    ['-', 'Les cartes sont tièdes des mains des autres. Vos doigts savent les battre. Vous ne vous rappelez pas l’avoir appris.', 'cam:table'],
  ],
  'd5.open': [
    ['-', 'Vous posez la question une seconde fois. Vous n’aviez pas prévu de la poser.', 'cam:table'],
    ['v', 'La plus courte chandelle a son compte. Le compte de quoi ?'],
    ['m', 'Son compte.', 'cam:m'],
    ['n', 'Le compte de ses jours.', 'cam:n', 'look:n:player'],
    ['m', 'Naïg !', 'look:m:n'],
    ['n', 'Il l’a demandé deux fois. On doit, quand c’est demandé deux fois.'],
    ['n', 'La plus courte chandelle ne voit pas le matin. C’est la règle ici, et dans toutes les maisons de la paroisse où un mort attend le dernier soir.', 'look:n:player'],
    ['-', 'Vous regardez les chandelles. Vous les comptez. Vous cherchez la vôtre.', 'cam:table'],
    ['f', 'Vous n’avez rien à craindre, vous.', 'cam:f', 'look:f:table'],
    ['-', 'Il l’a dit trop vite, et il le sait.'],
    ['m', 'Donne, Fañch.', 'cam:table'],
  ],
  'd6.open': [
    ['m', 'L’an dernier aussi, on a veillé ici. C’était ma fille, sur le banc.', 'cam:m', 'look:m:mort'],
    ['m', 'Et à minuit, c’est mon aîné qui a eu son compte.', 'look:m:player'],
    ['-', 'Le garçon regarde ses cartes comme si elles venaient de changer.', 'cam:f'],
    ['m', 'Voilà. Vous savez chez qui vous jouez.', 'cam:m'],
    ['-', 'Vous savez surtout qu’ils ont recommencé. Qu’après cela, ils ont remis la table, les chandelles, et tiré une chaise pour vous.', 'cam:table'],
    ['m', 'À moi de donner.'],
  ],

  // ───────────────────────────── ONZE HEURES : LE NOM ─────────────────────────────
  'name.bell': [
    ['@', '', 'sfx:bell11', 'cam:wide', 'wait:1500'],
    ['-', 'Onze coups. Le dernier met longtemps à s’éteindre.'],
    ['-', 'La vieille s’est levée. Son ombre monte jusqu’aux poutres.', 'cam:m'],
    ['m', 'Onze heures. À onze heures, le Veilleur dit son nom, s’il le sait.', 'look:m:player'],
    ['m', 'C’est la règle.'],
    ['-', 'Ils vous regardent tous les trois.', 'cam:wide', 'look:n:player', 'look:f:player'],
    ['-', 'Vous comprenez que le Veilleur, c’est vous. Que c’est ainsi qu’on vous nomme, ici, depuis que vous êtes entré.'],
  ],
  'name.why': [
    ['v', 'Pourquoi m’appelez-vous ainsi ?'],
    ['m', 'Parce qu’on ne doit pas vous appeler autrement.', 'cam:m'],
  ],
  'name.self': [
    ['v', 'Yann Riou.'],
    ['-', 'Vous l’avez dit avant de savoir que vous le saviez.', 'light:gutter'],
    ['-', 'La vieille se rassoit comme on tombe.', 'cam:m'],
    ['-', 'Le garçon a reculé jusqu’au mur.', 'cam:f'],
    ['n', 'Yann.', 'cam:n', 'look:n:player'],
    ['n', 'Tu es né dans ce lit. Tu es mon mari. Tu es mort sur cette chaise, il y a un an cette nuit, au dernier coup de minuit.'],
    ['m', 'Il l’a dit lui-même. Personne ici ne l’a nommé. Vous m’êtes témoins.', 'cam:m'],
  ],
  'name.told': [
    ['v', 'Je ne sais pas.'],
    ['m', 'Alors on ne le dira pas pour vous. C’est la règle aussi. On joue.', 'cam:m'],
    ['n', 'Non.', 'cam:n'],
    ['m', 'Naïg. Tav.', 'look:m:n'],
    ['n', 'J’ai un dit qui me reste sur le cœur depuis un an, et personne ne m’a ôté de cran pour ça.', 'look:n:player'],
    ['n', 'Tu t’appelles Yann Riou.', 'light:gutter'],
    ['m', 'Naïg !'],
    ['n', 'Tu es né dans ce lit. Tu es mon mari. Tu es mort sur cette chaise, il y a un an cette nuit, au dernier coup de minuit.'],
    ['-', 'Le garçon a reculé jusqu’au mur.', 'cam:f'],
  ],
  'name.silence': [
    ['@', '', 'sfx:silence', 'cam:wide', 'wait:2600'],
    ['-', 'Les cinq flammes se sont couchées ensemble, puis redressées.'],
    ['-', 'Tu attends que le nom te fasse quelque chose.'],
    ['-', 'Il ne te fait rien. Il te va, c’est tout. Comme un vêtement qu’on retrouve.'],
  ],
  'name.look.candle': [
    ['-', 'Ta chandelle. Tu l’as vue perdre des crans. Elle est entière.', 'cam:table'],
    ['m', 'On ne compte pas la cire de celui qui ne peut plus mourir.', 'cam:m'],
  ],
  'name.look.mort': [
    ['-', 'La vieille va au banc. Elle rabat le drap.', 'cam:mort', 'sfx:cloth'],
    ['m', 'C’est ton père.'],
    ['-', 'Un vieil homme, la mâchoire nouée d’un linge. Tu le reconnais à la peur que tu as eue de lui, enfant. Elle revient avant son visage.'],
  ],
  'name.look.her': [
    ['n', 'Je t’ai attendu toute l’année. Je savais que tu passerais ce soir.', 'cam:n', 'look:n:player'],
    ['n', 'Le dernier mort de l’an garde la charrette l’an qui vient. Et le dernier soir, il revient s’asseoir où un mort attend.'],
    ['n', 'Il y a un mort ici. Tu es revenu.'],
  ],
  'name.after': [
    ['m', 'Tu as gardé la charrette toute cette année, mon fils. Tu as fait tous les morts de la paroisse.', 'cam:m', 'look:m:player'],
    ['m', 'Tu ne t’en souviens pas. La charrette use le nom.'],
    ['f', 'Vingt-trois. Il y en a eu vingt-trois.', 'cam:f', 'look:f:table'],
    ['-', 'Vingt-trois. Le chiffre ne te dit rien. Tes mains, elles, le savent.'],
    ['-', 'Dehors, l’essieu a grincé. Tu sais maintenant à qui est la charrette, à la barrière.', 'sfx:axle'],
    ['v', 'Comment suis-je mort ?'],
    ['m', 'À ce jeu.', 'cam:m'],
    ['n', 'Ne le lui racontez pas. Qu’il le voie.', 'cam:n'],
    ['n', 'Regarde, Yann. Regarde comment.', 'look:n:player'],
  ],

  // ───────────────────────────── LE SOUVENIR ─────────────────────────────
  'mem.open': [
    ['@', '', 'cam:memory', 'music:memory', 'wait:1200'],
    ['-', 'Trente et un décembre 1912. Minuit moins peu.'],
    ['-', 'La même table. Sur le banc, c’est Katell. Elle avait quinze ans.'],
    ['-', 'En face de toi, un homme en feutre, que personne n’a nommé de la soirée.'],
    ['-', 'Devant toi, la plus courte des chandelles. Tu ne te rappelles pas avoir perdu tant de crans.'],
    ['-', 'Sur la cire, une lettre grattée au couteau. Ce n’est pas la tienne.'],
    ['x', 'À minuit, cartes sur table. Le Veilleur entame. Qui lève la der a son compte.'],
  ],
  'mem.t2': [['-', 'Tu cherches la carte qui te sauverait. Tu la cherches bien : tu as toujours bien joué.']],
  'mem.t3': [['-', 'L’homme en feutre joue sans hâte. Il a vu toutes tes cartes avant toi.']],
  'mem.t4': [['-', 'Il ne t’en reste qu’une. Elle n’a jamais été à toi.']],
  'mem.der': [
    ['@', '', 'sfx:bell12last', 'wait:900'],
    ['-', 'La der est pour toi.'],
    ['-', 'Quelqu’un a dit : « Ce n’est pas sa chandelle. » Tu ne sais plus qui. Peut-être personne.'],
    ['l', 'La chandelle est où elle est.'],
    ['-', 'Le dernier coup de minuit. Tu n’entends pas le suivant.', 'sfx:silence', 'wait:2200'],
  ],
  'mem.back': [
    ['@', '', 'cam:wide', 'music:room', 'wait:800'],
    ['n', 'La lettre sur la cire, c’était un G.', 'cam:n', 'look:n:player'],
    ['n', 'C’était la chandelle de ton père.'],
    ['-', 'Sous le drap, rien ne bouge.', 'cam:mort'],
    ['m', 'Il a vécu un an de plus. Jour pour jour, à deux nuits près. Il les a comptés.', 'cam:m'],
  ],

  // ───────────────────────────── ACTE III ─────────────────────────────
  'act3.rules': [
    ['m', 'Maintenant tu sais ce que tu sais. Il reste une heure, et la règle n’a pas changé.', 'cam:m', 'look:m:player'],
    ['x', 'Après onze heures, la der coûte double. La dernière avant minuit, triple.'],
    ['x', 'La der du Veilleur rallume.'],
    ['m', 'Si c’est toi qui lèves la der, tu rends de la cire à qui tu veux. C’est pour cela que ta chandelle se refaisait : tu te la rendais sans le savoir.'],
    ['x', 'À minuit, la plus courte chandelle des vivants reste seule à table avec le Veilleur et le Mort. Quatre cartes, sur table. Le Veilleur entame. Qui lève la der prend la charrette.'],
    ['m', 'Si c’est le Mort : il charrie l’an qui vient, et personne d’autre ne s’en va.', 'look:m:mort'],
    ['m', 'Si c’est le vivant : il passe au dernier coup de minuit, et il la prend.'],
    ['m', 'Si c’est toi : tu la gardes.', 'look:m:player'],
    ['f', 'Et un an de plus, on dit qu’il n’y a plus personne dessous.', 'cam:f'],
    ['m', 'On dit.', 'cam:m'],
    ['n', 'Je veux la plus courte chandelle, Yann. Je te le dis en face, pour que tu ne croies pas que je joue mal.', 'cam:n', 'look:n:player'],
    ['m', 'Et moi je te dis qu’elle ne l’aura pas tant qu’il me restera une carte.', 'cam:m', 'look:m:n'],
    ['-', 'Elles se regardent. C’est la première fois de la soirée que personne ne te regarde.', 'cam:wide'],
  ],
  'd7.open': [
    ['n', 'À moi de donner.', 'cam:n'],
    ['-', 'Elle bat les cartes en te regardant. Elle ne fredonne plus du tout.', 'cam:table', 'music:room'],
  ],
  'd8.open': [
    ['m', 'La dernière avant minuit. Elle coûte trois crans. C’est au Veilleur de la donner.', 'cam:m', 'look:m:player'],
    ['-', 'Tu bats les cartes. Trente-deux. Tu en as battu d’autres, cette année, que tu ne te rappelles pas.', 'cam:table'],
    ['-', 'Le chien a relevé la tête. Il sait ce que veut dire ce bruit-là.', 'sfx:dog'],
  ],

  // ───────────────────────────── MINUIT ─────────────────────────────
  'mid.measure': [
    ['@', '', 'cam:table', 'music:midnight', 'wait:800'],
    ['-', 'La vieille prend le couteau, et s’en sert comme d’une toise. Elle mesure les chandelles l’une après l’autre.'],
  ],
  'mid.swapped': [
    ['-', 'Elle s’arrête sur les deux chandelles que tu as changées de place. Elle sait. Elles savent tous.'],
    ['m', 'La chandelle est où elle est.', 'cam:m', 'look:m:player'],
    ['-', 'Elle l’a dit comme on rend une monnaie.'],
  ],
  'mid.finalist.1': [
    ['m', 'La plus courte est à Fañch.', 'cam:f', 'look:m:f'],
    ['-', 'Ton frère s’assoit en face de toi. Il a posé ses deux mains à plat, pour qu’on ne les voie pas trembler.'],
  ],
  'mid.finalist.2': [
    ['m', 'La plus courte est à moi.', 'cam:m', 'look:m:player'],
    ['-', 'Elle pose le couteau. Elle s’assoit en face de toi, droite, comme à l’église.'],
    ['n', 'Non. Marjan, non !', 'cam:n', 'label:m:name'],
    ['m', 'C’est mesuré.', 'cam:m'],
  ],
  'mid.finalist.3': [
    ['m', 'La plus courte est à Naïg.', 'cam:n', 'look:m:n'],
    ['-', 'Elle s’assoit en face de toi. Elle a ôté sa coiffe de deuil. Tu ne lui avais pas vu les cheveux depuis un an.'],
    ['-', 'Dans le berceau, l’enfant dort.', 'cam:cradle'],
  ],
  'mid.finalist.none': [
    ['m', 'Aucun vivant n’a perdu de cire.', 'cam:m'],
    ['m', 'Alors personne ne s’assoit. C’est entre toi et lui.', 'look:m:mort'],
    ['-', 'Ils se sont levés tous les trois. Ils se tiennent contre le mur, comme à un enterrement.', 'cam:wide'],
  ],
  'mid.deal': [
    ['x', 'À minuit, cartes sur table. Le Veilleur entame.'],
    ['-', 'Tu donnes quatre cartes à chacun, à découvert. Les autres se sont écartés de la table.', 'cam:table'],
    ['-', 'Il n’y a plus rien de caché. Tu vois ce qu’il faut jouer pour garder la charrette, pour la laisser au mort, pour la donner.'],
    ['-', 'Personne ne peut t’en empêcher. C’est cela, être assis à ta place.'],
    ['@', '', 'sfx:bellMidnightStart'],
    ['-', 'Au bourg, le premier coup de minuit.'],
  ],
  // Paroles du finaliste pendant la dernière donne (avant les levées 2, 3, 4).
  'mid.say.1.atoned.2': [['f', 'C’est ma main qui a changé les chandelles. Laisse ma main payer.', 'look:f:player']],
  'mid.say.1.atoned.3': [['f', 'Je les connais tous, ceux de ma classe. J’irai les chercher doucement.']],
  'mid.say.1.atoned.4': [['f', 'Regarde-moi, Yann. Rien qu’une fois comme avant.']],
  'mid.say.1.afraid.2': [['f', 'Pas moi. Yann, pas moi.', 'look:f:player']],
  'mid.say.1.afraid.3': [['f', 'Garde-la. Tu la tiens bien. Tu n’as fait de mal à personne, cette année.']],
  'mid.say.1.afraid.4': [['f', 'J’avais dix-huit ans. Il me l’a commandé.']],
  'mid.say.2.2': [['m', 'J’ai porté deux fils. Je peux bien porter une paroisse.', 'look:m:player']],
  'mid.say.2.3': [['m', 'Ne me la refuse pas pour me punir. Punis-moi autrement.']],
  'mid.say.2.4': [['m', 'Si ton frère doit tomber là-bas, que ce soit sa mère qui vienne.']],
  'mid.say.3.2': [['n', 'Laisse-moi la prendre.', 'look:n:player']],
  'mid.say.3.3': [['n', 'Un an, ce n’est rien. Je l’ai déjà fait, un an sans toi.']],
  'mid.say.3.4': [['n', 'Tu ne me dois pas de vivre. Joue ce que tu veux, mais regarde-moi en jouant.']],
  'mid.say.none.2': [['-', 'Sous le drap rabattu, le visage de ton père ne dit rien. Ses cartes parlent pour lui : il prend ce qu’il peut prendre.']],
  'mid.say.none.3': [['-', 'Ta mère prie. Ce n’est pas pour lui. Tu ne sais pas si c’est pour toi.']],
  'mid.say.none.4': [['-', 'Il te reste une carte, et à lui aussi.']],
  'mid.last': [
    ['@', '', 'sfx:bell12last', 'wait:1400'],
    ['-', 'Le douzième coup.'],
  ],
};
