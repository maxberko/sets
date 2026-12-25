import type { SessionTemplate } from './types'
import { seriesApresDeload } from '../lib/progression'

/**
 * Un Slot est un rôle, pas un exercice. « Presse haut des pectoraux, 3 × 8-12 » pèse
 * le même poids dans le volume hebdomadaire, qu'il ait été rempli par un développé
 * incliné en salle ou par des pompes pieds surélevés sur le tapis.
 */
export const SEANCES: SessionTemplate[] = [
  {
    id: 'pecs-a',
    // Nommée par ce qu'elle travaille, pas par son premier mouvement. « Haut des
    // pectoraux » est ce qui la distingue : c'est la seule séance où le haut
    // prend trois séries, contre deux dans l'autre.
    nom: 'Haut des pectoraux',
    sousTitre: 'Avec les abdominaux',
    programme: 'pecs',
    minutes: { salle: 39, tapis: 36 },
    demandeLieu: true,
    slots: [
      {
        id: 'a1', role: 'Haut des pectoraux', mode: 'reps', series: 3, reps: [8, 12], reposSec: 120, rir: 2,
        salle: 'developpe-incline-halteres', tapis: 'pompes-pieds-sureleves',
      },
      {
        id: 'a2', role: 'Presse horizontale', mode: 'reps', series: 3, reps: [6, 10], reposSec: 150, rir: 2,
        salle: 'developpe-couche-halteres', tapis: 'pompes-archer',
      },
      {
        id: 'a3', role: 'Pectoraux en étirement', mode: 'reps', series: 2, reps: [10, 15], reposSec: 90, rir: 1,
        salle: 'ecarte-poulie', tapis: 'pompes-lentes',
      },
      {
        id: 'a4', role: 'Bas des abdominaux', mode: 'reps', series: 3, reps: [8, 15], reposSec: 90, rir: 1,
        salle: 'releve-jambes-suspendu', tapis: 'crunch-inverse',
      },
      {
        id: 'a5', role: 'Flexion chargée', mode: 'reps', series: 3, reps: [10, 15], reposSec: 90, rir: 1,
        salle: 'crunch-poulie', tapis: 'roulade-avant-bras',
      },
      {
        id: 'a6', role: 'Anti-rotation', mode: 'reps-par-cote', series: 2, repsParCote: 10, reposSec: 60,
        salle: 'pallof-poulie', tapis: 'gainage-touches-epaule',
      },
    ],
  },
  {
    id: 'pecs-b',
    // « Milieu » seul aurait été faux : c'est la seule séance qui travaille le
    // bas des pectoraux, avec les dips.
    nom: 'Milieu et bas des pectoraux',
    sousTitre: 'Avec les abdominaux',
    programme: 'pecs',
    minutes: { salle: 38, tapis: 35 },
    demandeLieu: true,
    slots: [
      {
        id: 'b1', role: 'Presse horizontale', mode: 'reps', series: 3, reps: [6, 10], reposSec: 150, rir: 2,
        salle: 'developpe-couche-halteres', tapis: 'pompes-archer',
      },
      {
        id: 'b2', role: 'Haut des pectoraux', mode: 'reps', series: 2, reps: [8, 12], reposSec: 120, rir: 2,
        salle: 'developpe-incline-halteres', tapis: 'pompes-pieds-sureleves',
      },
      {
        id: 'b3', role: 'Bas des pectoraux', mode: 'reps', series: 2, reps: [8, 15], reposSec: 90, rir: 1,
        salle: 'dips-assistes', tapis: 'dips-chaises',
      },
      {
        id: 'b4', role: 'Bas des abdominaux', mode: 'reps', series: 3, reps: [10, 15], reposSec: 90, rir: 1,
        salle: 'releve-jambes-suspendu', tapis: 'crunch-inverse',
      },
      {
        id: 'b5', role: 'Anti-extension', mode: 'reps', series: 3, reps: [6, 12], reposSec: 90, rir: 1,
        salle: 'roulette-abdominale', tapis: 'roulade-avant-bras',
      },
      {
        id: 'b6', role: 'Obliques', mode: 'temps-par-cote', series: 2, secondes: 40, reposSec: 45,
        salle: 'gainage-lateral-leste', tapis: 'gainage-lateral',
      },
    ],
  },
  {
    id: 'mobilite',
    nom: 'Genoux et hanches',
    sousTitre: "Mobilité · hors de l'eau",
    programme: 'mobilite',
    minutes: { salle: 14, tapis: 14 },
    demandeLieu: false,
    slots: [
      { id: 'm1', role: 'Cheville', mode: 'temps-par-cote', series: 1, secondes: 45, reposSec: 10, salle: 'cheville-genou-mur', tapis: 'cheville-genou-mur' },
      { id: 'm2', role: 'Rotation de hanche', mode: 'temps-par-cote', series: 1, secondes: 45, reposSec: 10, salle: 'hanche-90-90', tapis: 'hanche-90-90' },
      { id: 'm3', role: 'Fléchisseurs de hanche', mode: 'temps-par-cote', series: 1, secondes: 45, reposSec: 10, salle: 'psoas-demi-genou', tapis: 'psoas-demi-genou' },
      { id: 'm4', role: 'Haut du dos', mode: 'reps-par-cote', series: 1, repsParCote: 10, reposSec: 10, salle: 'rotation-thoracique', tapis: 'rotation-thoracique' },
      { id: 'm5', role: 'Moyen fessier', mode: 'reps-par-cote', series: 2, repsParCote: 12, reposSec: 30, salle: 'abduction-hanche', tapis: 'abduction-hanche' },
      { id: 'm6', role: 'Contrôle du genou', mode: 'reps-par-cote', series: 2, repsParCote: 8, reposSec: 45, salle: 'descente-laterale', tapis: 'descente-laterale' },
      { id: 'm7', role: 'Ischio-jambiers', mode: 'reps', series: 2, reps: [5, 5], reposSec: 60, salle: 'curl-serviette', tapis: 'curl-serviette' },
      { id: 'm8', role: 'Adducteurs', mode: 'temps-par-cote', series: 2, secondes: 20, reposSec: 30, salle: 'copenhague', tapis: 'copenhague' },
      { id: 'm9', role: 'Réception', mode: 'reps-par-cote', series: 1, repsParCote: 5, reposSec: 30, salle: 'reception-unipodale', tapis: 'reception-unipodale' },
      { id: 'm10', role: 'Tronc', mode: 'reps-par-cote', series: 1, repsParCote: 8, reposSec: 30, salle: 'bird-dog-gainage', tapis: 'bird-dog-gainage' },
      { id: 'm11', role: 'Épaules', mode: 'reps-par-cote', series: 2, repsParCote: 12, reposSec: 30, salle: 'rotation-externe', tapis: 'rotation-externe' },
    ],
  },
  {
    id: 'popup',
    // Hors des trois formules : elle se lance depuis Programme, quand on veut, et
    // ne compte dans aucune cible hebdomadaire.
    nom: 'Pop-up',
    sousTitre: 'Surf · force et mobilité',
    programme: 'popup',
    minutes: { salle: 8, tapis: 8 },
    demandeLieu: false,
    slots: [
      { id: 'p1', role: 'Squat et buste', mode: 'reps', series: 1, reps: [10, 10], reposSec: 0, salle: 'popup-squat-thoracique', tapis: 'popup-squat-thoracique' },
      { id: 'p2', role: 'Poussée explosive', mode: 'reps', series: 1, reps: [5, 5], reposSec: 0, salle: 'popup-pompe-explosive', tapis: 'popup-pompe-explosive' },
      { id: 'p3', role: 'Poussée', mode: 'max', series: 1, reposSec: 0, salle: 'popup-pompes', tapis: 'popup-pompes' },
      { id: 'p4', role: 'Genoux sous le buste', mode: 'reps', series: 1, reps: [10, 10], reposSec: 0, salle: 'popup-jack-knife', tapis: 'popup-jack-knife' },
      { id: 'p5', role: 'Rotation de hanche', mode: 'reps', series: 1, reps: [10, 10], reposSec: 0, salle: 'popup-90-90', tapis: 'popup-90-90' },
      { id: 'p6', role: 'Contrôle de hanche', mode: 'reps-par-cote', series: 1, repsParCote: 5, reposSec: 0, salle: 'popup-talon-90-90', tapis: 'popup-talon-90-90' },
    ],
  },
  {
    id: 'puissance',
    // Hors des formules, comme la routine pop-up.
    nom: 'Puissance',
    sousTitre: 'Surf · explosivité',
    programme: 'puissance',
    minutes: { salle: 10, tapis: 10 },
    demandeLieu: false,
    slots: [
      { id: 'x1', role: 'Une jambe', mode: 'reps-par-cote', series: 1, repsParCote: 5, reposSec: 0, salle: 'puissance-bulgare-saute', tapis: 'puissance-bulgare-saute' },
      { id: 'x2', role: 'Chevilles', mode: 'reps', series: 1, reps: [10, 10], reposSec: 0, salle: 'puissance-pogos', tapis: 'puissance-pogos' },
      { id: 'x3', role: 'Départ arrêté', mode: 'reps', series: 1, reps: [5, 5], reposSec: 0, salle: 'puissance-box-jump-assis', tapis: 'puissance-box-jump-assis' },
      { id: 'x4', role: 'Tronc et bras', mode: 'reps', series: 1, reps: [5, 5], reposSec: 0, salle: 'puissance-slam', tapis: 'puissance-slam' },
      { id: 'x5', role: 'Saut vertical', mode: 'reps', series: 1, reps: [5, 5], reposSec: 0, salle: 'puissance-squat-saute', tapis: 'puissance-squat-saute' },
      { id: 'x6', role: 'Poussée explosive', mode: 'reps', series: 1, reps: [5, 5], reposSec: 0, salle: 'puissance-pompe-plyo', tapis: 'puissance-pompe-plyo' },
      { id: 'x7', role: 'Poussée latérale', mode: 'reps', series: 1, reps: [10, 10], reposSec: 0, salle: 'puissance-patineur', tapis: 'puissance-patineur' },
    ],
  },
  {
    id: 'rotation',
    // Hors des formules, comme les routines pop-up et puissance.
    nom: 'Rotation',
    sousTitre: 'Surf · obliques et tronc',
    programme: 'rotation',
    minutes: { salle: 8, tapis: 8 },
    demandeLieu: false,
    slots: [
      { id: 'r1', role: 'Obliques suspendus', mode: 'max', series: 1, reposSec: 0, rir: 2, salle: 'rotation-moulin-suspendu', tapis: 'rotation-moulin-suspendu' },
      { id: 'r2', role: 'Rotation du buste', mode: 'reps', series: 1, reps: [8, 12], reposSec: 0, salle: 'rotation-ballon', tapis: 'rotation-ballon' },
      { id: 'r3', role: 'Diagonale', mode: 'reps-par-cote', series: 1, reps: [8, 12], reposSec: 0, salle: 'rotation-bucheron', tapis: 'rotation-bucheron' },
      { id: 'r4', role: 'Obliques et adducteurs', mode: 'max-par-cote', series: 1, reposSec: 0, rir: 2, salle: 'rotation-copenhague', tapis: 'rotation-copenhague' },
    ],
  },
]

export type Jour = 'lun' | 'mar' | 'mer' | 'jeu' | 'ven' | 'sam' | 'dim'

export const JOURS: Jour[] = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim']

export const NOM_JOUR: Record<Jour, string> = {
  lun: 'Lundi', mar: 'Mardi', mer: 'Mercredi', jeu: 'Jeudi', ven: 'Vendredi', sam: 'Samedi', dim: 'Dimanche',
}

export const INITIALE_JOUR: Record<Jour, string> = {
  lun: 'L', mar: 'M', mer: 'M', jeu: 'J', ven: 'V', sam: 'S', dim: 'D',
}

/**
 * Trois formules. Elles ne changent pas le contenu des séances, seulement combien on
 * en fait, parce que l'investissement possible varie et qu'un plan qu'on ne tient pas
 * ne vaut rien. Les compromis sont réels et affichés tels quels au choix.
 */
export type Formule = 'legere' | 'standard' | 'soutenue'

export interface DescriptionFormule {
  id: Formule
  nom: string
  seances: number
  minutes: number
  resume: string
  /** Ce que la formule coûte ou tient, en une ligne : c'est ce qu'on lit au moment de choisir. */
  impact: string
  /** La formule mise en avant. Une seule, sinon le conseil n'en est plus un. */
  conseillee?: boolean
  compromis: string
}

export const FORMULES: DescriptionFormule[] = [
  {
    id: 'legere',
    nom: 'Légère',
    seances: 3,
    minutes: 90,
    resume: 'Deux séances de force, une de mobilité.',
    impact: 'Le muscle a son minimum, la mobilité reste sous la cible.',
    compromis:
      "Le muscle garde ses deux séances hebdomadaires, ce que la recherche demande au minimum. La mobilité passe en dessous de la cible d'amplitude, qui veut cinq minutes par muscle et par semaine.",
  },
  {
    id: 'standard',
    nom: 'Standard',
    seances: 5,
    minutes: 120,
    resume: 'Deux séances de force, trois de mobilité.',
    impact: 'Les deux cibles sont tenues : muscle et amplitude.',
    conseillee: true,
    compromis:
      'Les deux cibles sont tenues : 12 à 20 séries efficaces pour les pectoraux, et assez de temps de maintien pour gagner en amplitude.',
  },
  {
    id: 'soutenue',
    nom: 'Soutenue',
    seances: 6,
    minutes: 160,
    resume: 'Trois séances de force, trois de mobilité.',
    impact: 'Au-dessus des cibles : le gain se paie en temps.',
    // L'ancien texte affirmait rester dans la fourchette utile alors que la formule
    // la dépasse : 23 séries de pectoraux et 24 d'abdominaux par semaine.
    compromis:
      "Pectoraux et abdominaux passent au-dessus de vingt séries par semaine. Chaque série de plus rapporte un peu moins, sans jamais nuire : tu le paies surtout en temps et en récupération.",
  },
]

const PLANS: Record<Formule, Record<Jour, string[]>> = {
  legere: {
    lun: ['pecs-a'],
    mar: [],
    mer: [],
    jeu: ['pecs-b'],
    ven: [],
    sam: ['mobilite'],
    dim: [],
  },
  standard: {
    lun: ['pecs-a'],
    mar: ['mobilite'],
    mer: [],
    jeu: ['pecs-b'],
    ven: ['mobilite'],
    sam: ['mobilite'],
    dim: [],
  },
  soutenue: {
    lun: ['pecs-a'],
    mar: ['mobilite'],
    mer: ['pecs-b'],
    jeu: ['mobilite'],
    ven: ['pecs-a'],
    sam: ['mobilite'],
    dim: [],
  },
}

export function planDe(id: Formule): Record<Jour, string[]> {
  return PLANS[id] ?? PLANS.standard
}

export function descriptionFormule(id: Formule): DescriptionFormule {
  return FORMULES.find((f) => f.id === id) ?? FORMULES[1]!
}

/** Conservé pour les écrans qui n'ont pas besoin de la formule. */
export const PLAN = PLANS.standard

export const SEMAINES_BLOC = 8
export const SEMAINE_DELOAD = 5
/** Le deload garde les charges et coupe le volume. */
export const RATIO_DELOAD = 0.6

export function estSemaineDeDecharge(semaine: number): boolean {
  return semaine === SEMAINE_DELOAD
}

/**
 * La décharge ne concerne que le travail chargé. La mobilité n'a pas de charge à
 * relâcher, et ses gains suivent le temps de maintien hebdomadaire (Thomas 2018) :
 * la couper retirerait le stimulus sans rien récupérer en échange.
 */
export function dechargeConcerne(programme: string): boolean {
  return programme === 'pecs' || programme === 'abdos'
}

/**
 * Séries d'un créneau pour une semaine donnée du bloc. Seul point d'entrée de la
 * décharge : `seriesApresDeload` était écrite et testée mais aucun écran ne
 * l'appelait, si bien que la semaine 5 se faisait à plein volume.
 */
export function seriesDeLaSemaine(series: number, semaine: number): number {
  return seriesApresDeload(series, semaine, SEMAINE_DELOAD, RATIO_DELOAD)
}
