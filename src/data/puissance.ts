import type { Exercise, VideoRef } from './types'
import { POPUP } from './popup'

/**
 * La routine de puissance : sept exercices repris d'un reel de @surf_fitness_guy,
 * avec ses répétitions. Le huitième, un salto arrière, y est une blague.
 *
 * Mêmes règles que `popup.ts` : tout est à point creux, un seul tour faute de
 * séries et de repos annoncés, le reel reste la référence et les démonstrations
 * viennent de YouTube. Celui-ci ne montre pas de version débutant.
 */
const REEL = { url: 'https://www.instagram.com/p/DgrVH_ITIic/', creator: 'surf_fitness_guy' } satisfies VideoRef

// Le même geste que dans la routine pop-up : une seule fiche à tenir à jour.
const pompeExplosive = POPUP.find((e) => e.id === 'popup-pompe-explosive')!

export const PUISSANCE: Exercise[] = [
  {
    id: 'puissance-bulgare-saute',
    nom: 'Squat bulgare sauté',
    programme: 'puissance',
    resume: 'Une jambe à la fois · un box ou un banc',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Échauffe-toi d\'abord : c\'est le premier saut de la séance.',
      'Un pied posé derrière toi sur un box, l\'autre loin devant.',
      'Descends jusqu\'à ce que le genou arrière approche du sol.',
      'Pousse dans la jambe avant pour décoller, le pied arrière reste sur le box.',
      'Amortis, replace-toi, puis repars. Cinq répétitions, puis l\'autre jambe.',
    ],
    points: ['La jambe avant fait tout le travail', 'Réception souple, genou dans l\'axe du pied', 'Stable avant de repartir'],
    ressenti: 'La cuisse et la fesse de la jambe avant. Arrête la série quand le saut perd de la hauteur.',
    erreurs: ['Pousser avec le pied arrière.', 'Laisser le genou avant partir vers l\'intérieur.', 'Enchaîner sans avoir retrouvé l\'équilibre.'],
    pourquoi:
      "Il développe la poussée d'une seule jambe, avec l'équilibre en plus. Aucun essai ne montre d'effet de cette routine sur le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'ETrAGPaELbg', videoCreator: 'Elite Performance Institute' },
  },
  {
    id: 'puissance-pogos',
    nom: 'Pogos',
    programme: 'puissance',
    resume: 'Petits rebonds sur les chevilles',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Debout, pieds sous les hanches, mains sur les hanches.',
      'Rebondis sur l\'avant des pieds, genoux presque tendus.',
      'Repars dès que tu touches le sol, dix fois de suite.',
    ],
    points: ['Le moins de temps possible au sol', 'Chevilles fermes, genoux presque tendus', 'Buste droit'],
    ressenti: 'Un rebond sec dans les mollets et les chevilles, pas dans les cuisses.',
    erreurs: ['Plier les genoux comme pour un squat sauté.', 'S\'écraser sur les talons.', 'Chercher la hauteur au prix d\'un contact long.'],
    pourquoi:
      "Ils apprennent aux chevilles à renvoyer la force au lieu de l'absorber. C'est l'usage des préparateurs physiques, pas un résultat mesuré chez des surfeurs.",
    sources: [],
    video: { ...REEL, youtubeId: '-RmDmTvGzqA', videoCreator: 'PLAE' },
  },
  {
    id: 'puissance-box-jump-assis',
    nom: 'Saut sur box départ assis',
    programme: 'puissance',
    resume: 'Démarrer sans élan · deux box',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Assis au bord d\'un box, un second box stable devant toi.',
      'Pose les pieds au sol et lance les bras vers l\'avant.',
      'Saute directement sur le box, réception en squat, pieds entiers dessus.',
      'Redescends en marchant, rassieds-toi, puis repars. Cinq répétitions.',
    ],
    points: ['Explose dès que les pieds touchent le sol', 'Réception silencieuse, pieds entiers sur le box', 'Redescends en marchant'],
    ressenti: 'Une détente brusque des hanches et des cuisses, sans élan pour aider.',
    erreurs: ['Choisir un box trop haut.', 'Se balancer pour prendre de l\'élan.', 'Sauter en arrière pour redescendre.'],
    pourquoi:
      "Partir assis supprime l'élan : il faut produire la force d'un coup, comme au départ d'un pop-up. Le rapprochement est logique, aucun essai ne l'a vérifié.",
    sources: [],
    video: { ...REEL, youtubeId: '64OAo8kINPQ', videoCreator: 'OPEX Fitness' },
  },
  {
    id: 'puissance-slam',
    nom: 'Lancer de ballon au sol',
    programme: 'puissance',
    resume: 'Tout le corps · un médecine-ball sans rebond',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Debout, pieds largeur de hanches, ballon à deux mains.',
      'Monte le ballon au-dessus de la tête, corps étiré.',
      'Jette-le au sol devant toi le plus fort possible.',
      'Ramasse-le en pliant les genoux, puis repars. Cinq répétitions.',
    ],
    points: ['Lance de toutes tes forces à chaque fois', 'Le ventre et les hanches lancent, pas les bras seuls', 'Dos plat pour ramasser'],
    ressenti: 'Les abdominaux et le dos qui claquent ensemble.',
    erreurs: ['Accompagner le ballon au lieu de le lancer.', 'Utiliser un ballon qui rebondit vers le visage.', 'Arrondir le dos pour le ramasser.'],
    pourquoi:
      "Il entraîne le haut du corps et le tronc à produire de la vitesse, sans rien à freiner à la fin du geste. Aucun essai ne l'a testé pour le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'EsAhU1jHpiQ', videoCreator: 'Horton Barbell' },
  },
  {
    id: 'puissance-squat-saute',
    nom: 'Squat sauté avec haltères',
    programme: 'puissance',
    resume: 'Saut vertical · deux haltères légers',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Debout, un haltère léger dans chaque main, bras le long du corps.',
      'Descends en squat, hanches en arrière, dos plat.',
      'Saute le plus haut possible, bras tendus et immobiles.',
      'Amortis en pliant les genoux, replace-toi, puis repars. Cinq répétitions.',
    ],
    points: ['Léger et rapide, pas lourd et lent', 'Les haltères ne balancent pas', 'Réception souple, genoux dans l\'axe'],
    ressenti: 'Les cuisses et les fesses. Si le saut ralentit, pose les haltères.',
    erreurs: ['Charger trop lourd.', 'Se réceptionner jambes tendues.', 'Arrondir le dos en bas.'],
    pourquoi:
      "C'est la vitesse du saut qui compte : les haltères ajoutent juste de quoi pousser plus fort. Aucun essai ne mesure l'effet de cette routine sur le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'HPFMFB-f5C4', videoCreator: 'Rehab My Patient' },
  },
  {
    ...pompeExplosive,
    id: 'puissance-pompe-plyo',
    nom: 'Pompe pliométrique',
    programme: 'puissance',
    video: { ...pompeExplosive.video!, url: REEL.url },
  },
  {
    id: 'puissance-patineur',
    nom: 'Sauts de patineur',
    programme: 'puissance',
    resume: 'Bonds latéraux d\'une jambe sur l\'autre',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'En appui sur une jambe, genou fléchi, buste légèrement penché.',
      'Pousse sur le côté et bondis vers l\'autre jambe.',
      'Réceptionne-toi sur une seule jambe, l\'autre passe derrière.',
      'Repars dans l\'autre sens, dix bonds au total.',
    ],
    points: ['Pousse sur le côté, pas vers le haut', 'Le genou reste au-dessus du pied', 'Stable à chaque réception'],
    ressenti: "L'extérieur de la hanche et la cuisse de la jambe d'appui.",
    erreurs: ['Laisser le genou rentrer à la réception.', 'Poser le deuxième pied pour se rattraper.', 'Aller trop loin pour rester stable.'],
    pourquoi:
      "C'est le seul exercice de la routine qui pousse sur le côté, et chaque réception demande de contrôler le genou. Aucun essai ne l'a testé pour le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'U0ytym8CEOU', videoCreator: 'Physio Shota' },
  },
]
