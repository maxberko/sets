import type { Exercise, VideoRef } from './types'

/**
 * La routine pop-up : six exercices repris d'un reel de @surf_fitness_guy, avec
 * ses répétitions et ses deux versions, débutant et avancé.
 *
 * Tout est à point creux : ce sont des choix d'entraîneur, aucun essai ne teste
 * cette routine ni son effet sur le pop-up. La vidéo ne donne ni séries ni repos,
 * d'où un seul tour.
 *
 * Le reel n'est pas intégrable et ses images ne nous appartiennent pas : il reste
 * la référence, et les démonstrations viennent de YouTube. Une ligne par vidéo,
 * c'est le format que lit `scripts/verifier-videos.mjs`.
 */
const REEL = { url: 'https://www.instagram.com/p/Dg6zZ4qy0bX/', creator: 'surf_fitness_guy' } satisfies VideoRef

export const POPUP: Exercise[] = [
  {
    id: 'popup-squat-thoracique',
    nom: 'Squat et rotation du buste',
    programme: 'popup',
    resume: 'Hanches, chevilles et haut du dos',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Talons surélevés sur deux petits disques.',
      avance: 'Pieds à plat.',
    },
    etapes: [
      'Descends en squat profond, pieds un peu plus larges que les hanches.',
      'Ramène les deux mains devant la poitrine.',
      'Ouvre un bras vers le plafond en tournant le buste, le regard suit la main.',
      'Reviens au centre et change de côté, dix répétitions au total.',
    ],
    points: ['Le buste tourne, le bassin reste bas', 'Les talons restent en appui', 'Le regard suit la main'],
    ressenti: "Une ouverture dans le haut du dos, et l'intérieur des hanches qui travaille en bas du squat.",
    erreurs: ['Lever le bras sans tourner le buste.', 'Remonter le bassin à chaque rotation.', 'Laisser les genoux rentrer.'],
    pourquoi:
      "Au pop-up, les pieds passent sous le buste et on arrive accroupi, le buste tourné. Ce mouvement travaille les deux à la fois. Aucun essai ne l'a testé pour le surf.",
    sources: [],
    video: { ...REEL, youtubeId: 'BnjH18d-Vws', videoCreator: 'Camille Leblanc-bazinet' },
  },
  {
    id: 'popup-pompe-explosive',
    nom: 'Pompe explosive',
    programme: 'popup',
    resume: 'Pousser vite, comme pour quitter la planche',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Mains sur un box ou un banc stable.',
      avance: 'Mains au sol.',
    },
    etapes: [
      'En position de pompe, mains un peu plus larges que les épaules.',
      'Descends sous contrôle, poitrine près de l\'appui.',
      'Pousse le plus vite possible, jusqu\'à ce que les mains décollent.',
      'Amortis coudes souples, replace-toi, puis repars. Cinq répétitions.',
    ],
    points: ['Pousse assez fort pour décoller les mains', 'Le corps monte d\'un bloc', 'Réception coudes souples'],
    ressenti: 'Une poussée brève et nette. Arrête la série dès que la vitesse baisse.',
    erreurs: ['Laisser le bassin s\'affaisser à la poussée.', 'Se réceptionner bras verrouillés.', 'Continuer quand les mains ne décollent plus.'],
    pourquoi:
      "Le pop-up commence par une poussée rapide des bras. Ici c'est la vitesse qu'on cherche, pas la fatigue, d'où cinq répétitions seulement. Le claquement de mains du dessin est facultatif. Aucun essai ne montre d'effet de cette routine sur le pop-up.",
    sources: [],
    video: { ...REEL, youtubeId: 'bN11nmt2yJo', videoCreator: 'Rehab My Patient' },
  },
  {
    id: 'popup-pompes',
    nom: 'Pompes',
    programme: 'popup',
    resume: 'Autant de répétitions propres que possible',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Genoux au sol.',
      avance: 'Sur les pieds.',
    },
    etapes: [
      'Mains un peu plus larges que les épaules, corps aligné.',
      'Descends jusqu\'à approcher la poitrine du sol.',
      'Remonte bras tendus sans laisser tomber le bassin.',
      'Enchaîne autant de répétitions que possible, et arrête quand la forme se dégrade.',
    ],
    points: ['Arrête quand la forme lâche, pas après', 'Corps aligné des épaules aux talons', 'Amplitude complète'],
    ressenti: 'Les pectoraux, les triceps et les abdominaux qui tiennent le bassin.',
    erreurs: ['Couper l\'amplitude pour gagner des répétitions.', 'Creuser le bas du dos.', 'Écarter les coudes à angle droit.'],
    pourquoi:
      "La pompe explosive entraîne la vitesse, celle-ci entraîne la force et l'endurance de la même poussée. Ces séries ne comptent pas dans le volume hebdomadaire des pectoraux.",
    sources: ['ebben2011'],
    video: { ...REEL, youtubeId: 'dHeMPgul4A0', videoCreator: 'Champion Physical Therapy and Performance' },
  },
  {
    id: 'popup-jack-knife',
    nom: 'Jack knife sur ballon',
    programme: 'popup',
    resume: 'Ramener les genoux sous le buste · un gros ballon',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Les deux pieds sur le ballon.',
      avance: 'Un seul pied sur le ballon, l\'autre jambe levée.',
    },
    etapes: [
      'Mains au sol sous les épaules, tibias posés sur le ballon, corps aligné.',
      'Ramène les genoux vers la poitrine en faisant rouler le ballon.',
      'Marque un temps, épaules au-dessus des mains.',
      'Retends les jambes lentement. Dix répétitions ; sur une jambe, change à la moitié.',
    ],
    points: ['Les genoux viennent sous le buste', 'Les épaules restent au-dessus des mains', 'Retour lent, bassin tenu'],
    ressenti: 'Les abdominaux et l\'avant des hanches, avec les épaules qui stabilisent.',
    erreurs: ['Laisser le bas du dos se creuser au retour.', 'Reculer les épaules derrière les mains.', 'Laisser le ballon décider de la vitesse.'],
    pourquoi:
      "C'est le geste le plus proche du passage des pieds : bras en appui, jambes qui reviennent sous le buste. Les abdominaux y sont fortement activés, mais aucun essai ne mesure l'effet sur le pop-up.",
    sources: ['escamilla2010'],
    video: { ...REEL, youtubeId: 'c-8zdNwcXWU', videoCreator: 'Arun - Online Rehab' },
  },
  {
    id: 'popup-90-90',
    nom: '90/90 dynamique',
    programme: 'popup',
    resume: 'Rotation de hanche, d\'un côté à l\'autre',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Mains au sol derrière toi, fesses au sol.',
      avance: 'Sans les mains, et monte sur les genoux à chaque côté.',
    },
    etapes: [
      'Assis, une jambe pliée à 90 degrés devant, l\'autre à 90 degrés sur le côté.',
      'Bascule les deux genoux de l\'autre côté en pivotant sur les talons.',
      'En version avancée, pousse dans les hanches pour monter sur les genoux.',
      'Redescends sous contrôle et change de côté, dix répétitions au total.',
    ],
    points: ['Les deux genoux basculent ensemble', 'Buste haut', 'Lent et contrôlé'],
    ressenti: "L'extérieur de la hanche avant et l'intérieur de la hanche arrière.",
    erreurs: ['Se laisser tomber d\'un côté à l\'autre.', 'Arrondir le dos.', 'Continuer malgré un pincement à l\'avant de la hanche.'],
    pourquoi:
      "Faire passer le pied avant entre les mains demande de la rotation de hanche. Aucun essai n'a testé cet exercice : il repose sur l'anatomie et l'usage.",
    sources: ['surf-genou-hanche'],
    video: { ...REEL, youtubeId: 'eh72O2Y-jvg', videoCreator: 'Competitive Edge Physical Therapy and Performance' },
  },
  {
    id: 'popup-talon-90-90',
    nom: 'Touches de talon en 90/90',
    programme: 'popup',
    resume: 'Contrôle actif de la rotation de hanche',
    venues: ['tapis'],
    evidence: 'creuse',
    versions: {
      debutant: 'Mains au sol pour t\'aider, petite amplitude.',
      avance: 'Sans les mains.',
    },
    etapes: [
      'Assis en 90/90, buste tourné vers la jambe avant.',
      'Décolle la jambe arrière du sol.',
      'Fais-la passer devant toi et touche le pied avant avec le talon.',
      'Ramène-la lentement en arrière. Cinq répétitions, puis l\'autre côté.',
    ],
    points: ['La jambe arrière bouge, le buste reste haut', 'La jambe avant pousse dans le sol', 'Retour lent'],
    ressenti: 'Un travail profond autour de la hanche de la jambe qui bouge. Une crampe légère est fréquente au début.',
    erreurs: ['Se pencher en arrière pour lever la jambe.', 'Lancer la jambe.', 'Forcer malgré un pincement dans la hanche.'],
    pourquoi:
      "Le 90/90 donne l'amplitude, celui-ci apprend à s'en servir sans l'aide des mains. Aucun essai ne l'a testé pour le surf.",
    sources: ['surf-genou-hanche'],
    video: { ...REEL, youtubeId: 'JuINOPaNakM', videoCreator: 'GREATER THAN Performance & Rehab' },
  },
]
