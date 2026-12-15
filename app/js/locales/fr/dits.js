// ⚠️ SPOILERS — les « dits » : vérités dues par qui lève la der.
// q.<id>   : la question, telle que le joueur la pose.
// dit.<id> : la réponse (passage). Voir story.js pour le format des lignes.

export const questions = {
  // ── Fañch ──
  'f.door': 'Pourquoi barrer la porte ?',
  'f.age': 'Quel âge as-tu ?',
  'f.fear': 'De quoi as-tu peur ?',
  'f.brother': 'Qu’est-il arrivé à ton frère ?',
  'f.sir': 'Pourquoi m’appelles-tu « monsieur » ?',
  'f.swap': 'Qui a changé les chandelles ?',
  'f.threat': 'Que t’a dit le père avant de passer ?',
  'f.want': 'Que veux-tu que je fasse, à minuit ?',
  'f.after': 'Qu’arrive-t-il à celui qui rend la charrette ?',
  // ── Marjan ──
  'm.man': 'Qui était-il, pour vous ?',
  'm.four': 'Pourquoi faut-il être quatre ?',
  'm.veilleur': 'Qui est le Veilleur, dans vos règles ?',
  'm.katell': 'Qui d’autre a-t-on veillé sur ce banc ?',
  'm.pray': 'Pour qui priez-vous en jouant ?',
  'm.saw': 'Tu l’as vu faire ?',
  'm.why': 'Pourquoi veux-tu la plus courte ?',
  'm.after': 'Qu’arrive-t-il à celui qui rend la charrette ?',
  // ── Naïg ──
  'n.mourning': 'De qui portez-vous le deuil ?',
  'n.song': 'Que chantez-vous ?',
  'n.look': 'Pourquoi me regardez-vous ainsi ?',
  'n.der': 'Pourquoi cherchez-vous la der ?',
  'n.child': 'Comment s’appelle l’enfant ?',
  'n.why': 'Pourquoi veux-tu la charrette ?',
  'n.child2': 'Et le petit ?',
  'n.knew': 'Depuis quand sais-tu, pour les chandelles ?',
  'n.after': 'Qu’arrive-t-il à celui qui rend la charrette ?',
};

export const dits = {
  // Cadres : qui doit, qui demande.
  'dit.owes.1': [['m', 'La der est à Fañch. Il doit un dit. Demandez.', 'cam:f', 'look:m:player']],
  'dit.owes.2': [['m', 'La der est à moi. Je dois un dit. Demandez.', 'cam:m', 'look:m:player']],
  'dit.owes.3': [['m', 'La der est à Naïg. Elle doit un dit. Demandez.', 'cam:n', 'look:m:player']],
  'dit.owes.1.tu': [['m', 'La der est à Fañch. Il te doit un dit.', 'cam:f']],
  'dit.owes.2.tu': [['m', 'La der est à moi. Je te dois un dit.', 'cam:m']],
  'dit.owes.3.tu': [['m', 'La der est à Naïg. Elle te doit un dit.', 'cam:n']],
  'dit.none': [
    ['m', 'Il n’y a plus de question que la règle permette. Le dit reste dû.', 'cam:m'],
    ['-', 'Une vérité due, qu’on ne réclame pas. Elle reste sur la table avec les cartes.'],
  ],
  'dit.more.1': [['m', 'Il reste un dit. Demande encore.', 'cam:m', 'look:m:player']],
  'dit.more.2': [['m', 'Trois crans, trois dits. Il en reste deux. Demande.', 'cam:m', 'look:m:player']],
  'dit.notch.1': [['-', 'La vieille prend le couteau. Un cran de cire tombe sur la table. Elle le pousse du doigt vers le banc.', 'sfx:knife', 'cam:table']],
  'dit.notch.1.again': [['-', 'Le couteau. Un cran.', 'sfx:knife', 'cam:table']],
  'dit.notch.2': [['-', 'Le couteau. Deux crans, cette fois.', 'sfx:knife', 'cam:table']],
  'dit.notch.3': [['-', 'Le couteau. Trois crans. La flamme descend d’un coup, comme quelqu’un qui s’assoit.', 'sfx:knife', 'cam:table']],

  // ── Fañch ──
  'dit.f.door': [
    ['f', 'Pour que rien n’entre.', 'cam:f', 'look:f:door'],
    ['f', 'Enfin… plus rien.'],
    ['-', 'Il regarde la barre comme s’il comptait sur elle.'],
  ],
  'dit.f.age': [
    ['f', 'Dix-neuf. Vingt en mars.', 'cam:f'],
    ['f', 'Je pars au régiment à l’automne. Trois ans, avec leur nouvelle loi. Mamm dit que trois ans, ça passe.'],
    ['-', 'Il compte sur ses doigts jusqu’à l’automne. Vous regardez ses doigts.'],
  ],
  'dit.f.fear': [
    ['f', 'De rien.', 'cam:f', 'look:f:table'],
    ['m', 'Fañch. Un dit.', 'look:m:f'],
    ['-', 'Le mensonge lui reste dans la bouche comme une arête.'],
    ['f', 'Du banc. De ce qu’il y a sur le banc.', 'look:f:mort'],
    ['f', 'Il n’était pas commode vivant. Je ne vois pas pourquoi il le serait devenu.'],
  ],
  'dit.f.brother': [
    ['f', 'Il a eu la plus courte chandelle.', 'cam:f', 'look:f:table'],
    ['f', 'Il avait bien joué, pourtant. Toute la soirée. Il jouait mieux que nous tous.'],
    ['-', 'Il attend que vous demandiez comment on peut bien jouer et avoir la plus courte. Vous n’avez droit qu’à une question.'],
  ],
  'dit.f.sir': [
    ['f', 'Parce que je ne dois pas vous appeler autrement.', 'cam:f'],
    ['f', 'Et parce que si je vous appelais autrement, je ne pourrais plus tenir mes cartes.', 'look:f:player'],
  ],
  'dit.f.swap': [
    ['-', 'Il pose ses cartes. Il met longtemps.', 'cam:f'],
    ['f', 'Moi.', 'look:f:player'],
    ['f', 'Tu étais sorti chercher du bois. Il m’a regardé, il a regardé les chandelles. Il n’a même pas eu besoin de le dire.'],
    ['f', 'J’ai pris la sienne, j’ai pris la tienne. Ça ne pèse rien, une chandelle.'],
    ['f', 'J’avais dix-huit ans et j’avais peur de lui. Ce n’est pas une excuse. C’est le dit.'],
    ['-', 'Ta mère a fermé les yeux. Naïg, non : elle savait.', 'cam:wide'],
    ['f', 'Alors c’est à moi de m’asseoir en face de toi. Pas à elles. À moi.', 'cam:f', 'look:f:player'],
  ],
  'dit.f.threat': [
    ['f', 'Il m’a fait venir contre le lit. Il n’avait plus de voix. Il a fallu que je me penche.', 'cam:f', 'look:f:mort'],
    ['f', 'Il a dit : « Si c’est moi qui prends la charrette, je viendrai te chercher le premier. »'],
    ['f', 'Il a dit « le premier » comme on promet quelque chose à un enfant.'],
  ],
  'dit.f.want.afraid': [
    ['f', 'Garde-la.', 'cam:f', 'look:f:player'],
    ['f', 'Tu la mènes depuis un an et personne ne s’est plaint. Les gens disent que cette année, dans la paroisse, on est mort doucement.'],
    ['f', 'Garde-la, et je n’aurai plus peur d’entendre une charrette.'],
    ['-', 'Il ne te demande pas ce que cela te coûte. Il le sait. Il te le demande quand même.'],
  ],
  'dit.f.want.atoned': [
    ['f', 'Me la donner.', 'cam:f', 'look:f:player'],
    ['f', 'Pas pour être quitte. On n’est pas quitte. Pour que ce soit dit, et fait.'],
  ],
  'dit.f.after': [
    ['f', 'Je ne sais pas.', 'cam:f'],
    ['f', 'Mais celui qui la garde, on dit qu’il oublie tout. Même le mal qu’on lui a fait.'],
    ['-', 'Tu entends ce qu’il espère.'],
  ],

  // ── Marjan ──
  'dit.m.man': [
    ['m', 'Mon homme. Quarante-six ans sous le même toit.', 'cam:m', 'look:m:mort'],
    ['-', 'Elle n’a pas dit qu’elle le pleurait.'],
  ],
  'dit.m.four': [
    ['m', 'Parce qu’il faut que quelqu’un vienne du dehors.', 'cam:m', 'look:m:player'],
    ['m', 'Ce n’est pas un jeu de famille. C’est un jeu qu’une famille joue avec celui qui vient.'],
  ],
  'dit.m.veilleur': [
    ['m', 'Celui qui veille.', 'cam:m'],
    ['-', 'Elle doit la vérité. Elle ne doit pas davantage.'],
  ],
  'dit.m.katell': [
    ['m', 'Ma fille. Katell. Elle aurait eu seize ans à la Chandeleur.', 'cam:m', 'look:m:mort'],
    ['m', 'La fièvre l’a prise à Noël et ne l’a pas rendue.'],
    ['m', 'Elle est restée trois jours sur ce banc. Ce banc-là en a vu plus que le recteur.'],
  ],
  'dit.m.pray': [
    ['m', 'Pas pour lui.', 'cam:m', 'look:m:mort'],
    ['m', 'Pour celui qui est sur les chemins.', 'look:m:player'],
    ['-', 'Elle vous a regardé en le disant. Puis elle a regardé ses cartes, longtemps.', 'look:m:table'],
  ],
  'dit.m.saw': [
    ['m', 'Oui.', 'cam:m', 'look:m:player'],
    ['m', 'J’ai vu la main de ton frère sur les chandelles, et j’ai regardé mes cartes.', 'look:m:table'],
    ['m', 'Si je parlais, c’était ton père qui s’asseyait à minuit. Quarante-cinq ans que je ne lui avais jamais dit non. Je n’ai pas su commencer ce soir-là.'],
    ['m', 'Voilà mon dit. J’ai regardé mes cartes.', 'look:m:player'],
  ],
  'dit.m.why': [
    ['m', 'Parce que j’ai soixante-six ans, qu’elle en a vingt-quatre, et qu’il y a dans ce berceau un enfant qui a déjà perdu son père.', 'cam:m'],
    ['m', 'Et parce que je te dois une mort, mon fils. Ne dis pas non. Je sais compter aussi.', 'look:m:player'],
  ],
  'dit.m.after': [
    ['m', 'Il a la paix. Il s’en va avec ceux de l’Anaon, et on ne le voit plus aux carrefours.', 'cam:m'],
    ['m', 'C’est ce qu’on dit.'],
    ['m', 'Personne n’est revenu dire le contraire.'],
    ['-', 'Elle entend ce qu’elle vient de dire, et à qui. Elle ne le retire pas.'],
  ],

  // ── Naïg ──
  'dit.n.mourning': [
    ['n', 'De mon mari.', 'cam:n', 'look:n:player'],
    ['n', 'Un an ce soir.'],
    ['-', 'Elle a dit « ce soir » comme une chose qu’elle vous tendait. Vous ne savez pas quoi en faire.'],
  ],
  'dit.n.song': [
    ['n', 'Une gwerz. Une complainte d’ici.', 'cam:n'],
    ['n', 'Mon mari la chantait faux. Je la chante faux, comme lui, pour me souvenir juste.', 'look:n:player'],
  ],
  'dit.n.look': [
    ['n', 'Parce que vous êtes assis à contre-jour, et que je cherche votre figure.', 'cam:n', 'look:n:player'],
    ['m', 'Naïg.', 'look:m:n'],
    ['n', 'C’est la vérité. Je la cherche.'],
  ],
  'dit.n.der': [
    ['n', 'Parce que je la veux.', 'cam:n', 'look:n:player'],
    ['n', 'La plus courte chandelle s’assoit en face de vous, à minuit. Je veux m’asseoir en face de vous.'],
    ['-', 'Vous retournez la phrase dans votre tête. Elle ne change pas.'],
  ],
  'dit.n.child': [
    ['n', 'Yannig.', 'cam:n', 'look:n:cradle'],
    ['n', 'Comme son père, qui ne l’a pas vu. Il est né à la Saint-Jean. Son père était en terre depuis avant les Rois.', 'look:n:player'],
  ],
  'dit.n.why': [
    ['n', 'Pour que tu la lâches.', 'cam:n', 'look:n:player'],
    ['n', 'Un an que tu passes devant cette maison sans savoir que c’est la tienne. Je t’ai entendu, des nuits. Le chien aussi.'],
    ['n', 'Je la prends, tu t’en vas, et dans un an je la rends à un autre. Je sais attendre : j’ai appris.'],
  ],
  'dit.n.child2': [
    ['n', 'Il a une grand-mère. Il a un oncle. Il a une ferme.', 'cam:n', 'look:n:cradle'],
    ['-', 'Elle doit un dit. Ce n’en est pas un, et elle le sait.'],
    ['n', 'Je n’ai pas de réponse. Voilà le dit : je n’ai pas de réponse, et je la veux quand même.', 'look:n:player'],
  ],
  'dit.n.knew': [
    ['n', 'Depuis le pardon de mai. Fañch avait bu. Il me l’a dit en pleurant dans mon tablier, comme un petit.', 'cam:n'],
    ['n', 'J’ai porté ton fils trois semaines encore en sachant cela, sous le même toit que ton père.'],
    ['n', 'Je ne lui ai jamais rien dit. Je l’ai regardé compter ses jours. C’était assez.', 'look:n:mort'],
  ],
  'dit.n.after': [
    ['n', 'Il attend.', 'cam:n', 'look:n:player'],
    ['n', 'Sur le seuil, de l’autre côté. Il attend celle qui l’aime. Ma grand-mère le disait, et elle n’a jamais menti qu’au recteur.'],
  ],

  // ── Le Mort : la maison dit pour lui ──
  'dit.g.ask': [
    ['m', 'La der est au Mort. C’est lui qui doit, et il ne peut plus dire.', 'cam:mort', 'look:m:mort'],
    ['m', 'Alors la maison dit pour lui. Désignez qui parle : celui-là devra une chose vraie sur le Mort.', 'cam:m', 'look:m:player'],
  ],
  'dit.g.ask.again': [['m', 'La der est au Mort. La maison dit pour lui. Qui parle ?', 'cam:mort', 'look:m:player']],
  'dit.g.ask.tu': [['m', 'La der est au Mort. La maison dit pour lui. Désigne qui parle.', 'cam:mort', 'look:m:player']],
  'dit.g.1.a': [
    ['f', 'Il comptait tout. Les œufs, les allumettes, les pas d’ici au bourg.', 'cam:f', 'look:f:mort'],
    ['f', 'Il disait qu’un homme qui ne compte pas se fait voler ses jours.'],
  ],
  'dit.g.1.b': [
    ['f', 'Il avait peur de ce soir. Depuis un an.', 'cam:f', 'look:f:mort'],
    ['f', 'Il comptait les jours à l’envers, sur le manteau de la cheminée, avec un clou. Il lui en restait deux à barrer.'],
  ],
  'dit.g.1.c': [
    ['f', 'Il la veut, la charrette. Il me l’a dit.', 'cam:f', 'look:f:mort'],
    ['f', 'Il a dit : « C’est encore marcher. »'],
  ],
  'dit.g.2.a': [
    ['m', 'Il est mort en demandant l’heure. Avant-hier, quatre heures dix du matin. Il l’a demandée trois fois.', 'cam:m', 'look:m:mort'],
    ['m', 'On a arrêté l’horloge dessus, comme cela se fait. Il aurait voulu qu’on la laisse marcher.'],
  ],
  'dit.g.2.b': [
    ['m', 'L’an dernier, à onze heures, c’est sa chandelle à lui qui était la plus courte.', 'cam:m', 'look:m:mort'],
    ['-', 'Vous attendez la suite.'],
    ['m', 'Vous avez demandé une chose vraie. Vous l’avez.', 'look:m:player'],
  ],
  'dit.g.2.c': [
    ['m', 'Il n’a jamais demandé pardon. Pas à toi : il ne pouvait plus. Pas à moi. Pas au recteur, qui est venu pour rien.', 'cam:m', 'look:m:mort'],
    ['m', 'Il a demandé l’heure.'],
  ],
  'dit.g.3.a': [
    ['n', 'Il ne m’a pas dit un mot depuis la Saint-Jean. Depuis que le petit est né.', 'cam:n', 'look:n:mort'],
    ['n', 'Il ne pouvait pas regarder le berceau.'],
  ],
  'dit.g.3.b': [
    ['n', 'Au printemps, il a gravé une ligne dans la boîte du jeu. La dernière, tout en bas.', 'cam:n'],
    ['n', 'C’est la seule chose qu’il ait écrite de sa vie. Lisez-la. Tout l’homme est dedans.', 'look:n:player'],
  ],
  'dit.g.3.c': [
    ['n', 'Le jour où j’ai su, je suis allée devant lui, grosse de ton fils. Je n’ai rien dit.', 'cam:n', 'look:n:mort'],
    ['n', 'Il a dit : « La chandelle est où elle est. » Puis il a pris son couteau, et il l’a écrit dans la boîte, pour ne plus avoir à le redire.'],
  ],
  'dit.g.empty': [
    ['m', 'La der est au Mort.', 'cam:mort', 'look:m:mort'],
    ['-', 'Ils se regardent. Chacun a dit de lui ce qu’il pouvait dire à cette heure.', 'cam:wide'],
    ['m', 'Le cran tombe quand même.', 'cam:m'],
  ],

  // ── Le Veilleur doit un dit (avant d’être nommé) ──
  'dit.v.owes': [['m', 'La der est à vous. Vous devez un dit.', 'cam:m', 'look:m:player']],
  'dit.v2.ask': [['f', 'Qu’est-ce que vous menez, dans votre charrette ?', 'cam:f', 'look:f:player']],
  'dit.v2.tonight': [
    ['v', 'Rien, ce soir.'],
    ['f', 'Ce soir.', 'cam:f'],
    ['-', 'Il a répété le mot tout bas, pour personne.'],
  ],
  'dit.v2.look': [
    ['v', 'Je ne regarde pas ce que je mène.'],
    ['m', 'C’est mieux ainsi.', 'cam:m'],
    ['-', 'Elle l’a dit avec une sorte de douceur. C’est la première.'],
  ],
  'dit.v2.room': [
    ['v', 'De la place.'],
    ['-', 'Vous ne savez pas pourquoi vous avez dit cela. Le garçon a reculé sa chaise.', 'cam:f'],
  ],
  'dit.v3.ask': [['n', 'Est-ce que quelqu’un vous attend, quelque part ?', 'cam:n', 'look:n:player']],
  'dit.v3.wife': [
    ['v', 'Oui. Ma femme.'],
    ['-', 'Vous l’avez dit pour voir si cela viendrait. C’est venu.'],
    ['-', 'La jeune femme a fermé les yeux.', 'cam:n'],
    ['m', 'Jouons.', 'cam:m'],
  ],
  'dit.v3.forgot': [
    ['v', 'Je ne m’en souviens pas.'],
    ['n', 'Ce n’est pas ce que je demandais.', 'cam:n'],
    ['n', 'Mais c’est un dit.'],
  ],
  'dit.v4.ask': [['m', 'Depuis quand êtes-vous sur les chemins ?', 'cam:m', 'look:m:player']],
  'dit.v4.year': [
    ['v', 'Depuis un an, je crois.'],
    ['-', 'Un an. Vous n’y aviez pas pensé avant de le dire.'],
    ['f', 'Un an ce soir.', 'cam:f'],
    ['m', 'Fañch.', 'look:m:f'],
  ],
  'dit.v4.count': [
    ['v', 'Je ne compte pas les jours.'],
    ['m', 'Il y en a ici qui les ont comptés pour vous.', 'cam:m', 'look:m:mort'],
  ],
  'dit.v5.ask': [['f', 'Est-ce que vous nous voulez du mal ?', 'cam:f', 'look:f:player']],
  'dit.v5.no': [
    ['v', 'Non.'],
    ['f', 'Il a dit non. Mamm, il a dit non.', 'cam:f', 'look:f:m'],
    ['m', 'Il a dit non ce soir.', 'cam:m'],
  ],
  'dit.v5.owe': [
    ['v', 'Je ne sais pas ce que vous me devez.'],
    ['-', 'Vous vouliez dire : ce que je vous dois. La phrase est sortie à l’envers. Vous ne pouvez pas la reprendre.'],
    ['-', 'Personne ne la relève.', 'cam:wide'],
  ],
  'dit.v.struck': [['-', 'Vous ouvrez la bouche pour le dire. Cela ne vient pas.']],
  'dit.v.spent': [
    ['m', 'Vous avez dit ce que vous saviez dire. Le reste, vous ne le savez pas encore.', 'cam:m', 'look:m:player'],
  ],
  'dit.v.relit': [['-', 'Votre chandelle. Vous auriez juré qu’on lui avait ôté de la cire.', 'cam:table']],

  // ── Acte III : la der du Veilleur rallume ──
  'dit.relight.ask': [
    ['m', 'La der est à toi. Tu ne dois plus de dit : tu rallumes. À qui rends-tu la cire ?', 'cam:m', 'look:m:player'],
  ],
  'dit.relight.none': [
    ['-', 'Tu ne rallumes personne. La cire que tu aurais rendue reste dans tes mains, qui n’en ont pas l’usage.', 'cam:table'],
  ],
  'dit.relight.1': [
    ['-', 'Tu rends sa cire à ton frère. La flamme remonte devant lui.', 'cam:f', 'light:flare'],
    ['f', 'Ne fais pas ça pour moi.', 'look:f:player'],
  ],
  'dit.relight.1.afraid': [
    ['-', 'Tu rends sa cire à ton frère. La flamme remonte devant lui.', 'cam:f', 'light:flare'],
    ['f', 'Merci. Merci, Yann.', 'look:f:player'],
    ['-', 'Il l’a dit trop vite. Il a honte de l’avoir dit.'],
  ],
  'dit.relight.2': [
    ['-', 'Tu rends sa cire à ta mère. La flamme remonte devant elle.', 'cam:m', 'light:flare'],
    ['m', 'Tu es têtu. Tu l’as toujours été. C’est de moi que tu le tiens.', 'look:m:player'],
  ],
  'dit.relight.3': [
    ['-', 'Tu rends sa cire à Naïg. La flamme remonte devant elle.', 'cam:n', 'light:flare'],
    ['n', 'Arrête de me rallumer.', 'look:n:player'],
    ['-', 'Elle ne le dit pas comme un ordre.'],
  ],
};

// Réponses du Veilleur : options proposées, dont une qui ne peut pas être dite (mensonge).
export const veilleurOptions = {
  v1: { town: 'Du bourg.', road: 'Par le chemin creux.', far: 'De loin.', forgot: 'Je ne sais plus.' },
  v2: { peat: 'De la tourbe.', tonight: 'Rien, ce soir.', look: 'Je ne regarde pas ce que je mène.', room: 'De la place.' },
  v3: { nobody: 'Personne.', wife: 'Oui. Ma femme.', forgot: 'Je ne m’en souviens pas.' },
  v4: { morning: 'Depuis ce matin.', year: 'Depuis un an, je crois.', count: 'Je ne compte pas les jours.' },
  v5: { yes: 'Oui.', no: 'Non.', owe: 'Je ne sais pas ce que je vous dois.' },
};
