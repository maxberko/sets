import type { Exercise, VideoRef } from './types'

/**
 * La routine de rotation : quatre exercices repris d'un reel de @surf_fitness_guy.
 *
 * La vidéo ne donne aucune répétition. Elles viennent de sa réponse à un
 * commentaire : une ou deux répétitions en réserve au poids du corps, 8 à 12 avec
 * charge. Pour le reste, mêmes règles que `popup.ts` : points creux, un seul tour,
 * le reel en référence et les démonstrations sur YouTube.
 */
const REEL = { url: 'https://www.instagram.com/p/DY34ghwT7S8/', creator: 'surf_fitness_guy' } satisfies VideoRef

export const ROTATION: Exercise[] = [
  {
    id: 'rotation-moulin-suspendu',
    nom: 'Moulin suspendu',
    programme: 'rotation',
    resume: 'Grand cercle des jambes · une barre de traction',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Suspends-toi à la barre, bras tendus, épaules actives.',
      'Monte les jambes tendues par un côté, jusqu\'à hauteur de la barre.',
      'Passe-les de l\'autre côté, puis redescends en finissant le cercle.',
      'Marque un temps en bas et repars dans l\'autre sens.',
      'Trop dur ? Plie les genoux et réduis le cercle.',
    ],
    points: ['Arrête une ou deux répétitions avant l\'échec', 'Sans élan, le ventre mène les jambes', 'Bras tendus, épaules actives'],
    ressenti: 'Les obliques et le bas du ventre, et les avant-bras qui tiennent la barre.',
    erreurs: ['Se balancer pour lancer les jambes.', 'Laisser tomber les jambes à la descente.', 'Pendre les épaules relâchées.'],
    pourquoi:
      "Les jambes tournent autour d'un buste qui résiste : c'est l'exercice le plus dur de la routine. Aucun essai ne l'a testé pour le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'eAzGwMsns6M', videoCreator: 'Lifetime Lean' },
  },
  {
    id: 'rotation-ballon',
    nom: 'Rotations sur ballon',
    programme: 'rotation',
    resume: 'Obliques · un gros ballon et un haltère',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Haut du dos sur le ballon, pieds au sol, bassin haut.',
      'Tiens un haltère à deux mains au-dessus de la poitrine, bras tendus.',
      'Tourne le buste d\'un côté en roulant sur l\'épaule.',
      'Reviens au centre et tourne de l\'autre côté, 8 à 12 répétitions.',
    ],
    points: ['Le buste tourne avec les bras', 'Le bassin reste haut', 'Lent dans les deux sens'],
    ressenti: 'Les côtés du ventre, avec les fessiers qui tiennent le bassin.',
    erreurs: ['Bouger seulement les bras.', 'Laisser tomber le bassin.', 'Prendre trop lourd pour contrôler le retour.'],
    pourquoi:
      "Le buste tourne sur un bassin qui reste en place, comme les épaules qui lancent un virage. Le rapprochement est logique, aucun essai ne l'a vérifié.",
    sources: [],
    video: { ...REEL, youtubeId: '4JoAA513yvo', videoCreator: 'FitForLifeCoaches' },
  },
  {
    id: 'rotation-bucheron',
    nom: 'Bûcheron à genou',
    programme: 'rotation',
    resume: 'Diagonale de la hanche à l\'épaule · un haltère',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Un genou au sol, l\'autre pied devant, buste droit.',
      'Tiens un haltère à deux mains près de la hanche, côté genou au sol.',
      'Monte-le en diagonale au-dessus de l\'épaule opposée, en tournant le buste.',
      'Redescends par le même chemin. 8 à 12 répétitions, puis l\'autre côté.',
    ],
    points: ['Le buste tourne, le bassin reste stable', 'Bras presque tendus', 'Descente contrôlée'],
    ressenti: 'Les obliques et la fesse du côté du genou au sol, qui garde l\'équilibre.',
    erreurs: ['Tirer avec les bras sans tourner.', 'Cambrer en haut.', 'Laisser l\'haltère retomber.'],
    pourquoi:
      "Il relie les hanches aux épaules dans une même diagonale, et la position à genou empêche de tricher avec les jambes. Aucun essai ne l'a testé pour le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'sd_BAdlhXww', videoCreator: 'Human Kinetics' },
  },
  {
    id: 'rotation-copenhague',
    nom: 'Copenhague dynamique',
    programme: 'rotation',
    resume: 'Adducteurs et obliques · un banc ou une chaise',
    venues: ['tapis'],
    evidence: 'creuse',
    etapes: [
      'Sur le côté, coude sous l\'épaule, pied du dessus posé sur un banc.',
      'La jambe du dessous reste décollée du sol, juste sous le banc.',
      'Laisse descendre le bassin vers le sol, sans le poser.',
      'Remonte jusqu\'à la ligne droite, puis recommence. Change ensuite de côté.',
      'Trop dur ? Pose le genou sur le banc au lieu du pied.',
    ],
    points: ['Arrête une ou deux répétitions avant l\'échec', 'Coude sous l\'épaule', 'Le bassin monte et descend, le buste ne tourne pas'],
    ressenti: "L'intérieur de la cuisse du dessus et le côté du ventre près du sol.",
    erreurs: ['Poser le bassin entre deux répétitions.', 'Laisser l\'épaule s\'écraser vers l\'oreille.', 'Commencer par la version pied si le genou suffit.'],
    pourquoi:
      "La version tenue du Copenhague est déjà dans la séance de mobilité. Ici le bassin bouge, ce qui ajoute le travail des obliques. Cette variante, elle, n'a pas été testée.",
    sources: [],
    video: { ...REEL, youtubeId: 'aDsaGBnvDQo', videoCreator: 'E3 Rehab Exercise Library' },
  },
]
