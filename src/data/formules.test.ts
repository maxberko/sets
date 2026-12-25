import { describe, it, expect } from 'vitest'
import { FORMULES, JOURS, SEANCES, planDe, descriptionFormule, estSemaineDeDecharge, seriesDeLaSemaine, dechargeConcerne } from './seances'
import { TOUS_EXERCICES, blocsDeSeance, exercice, sourcesFor } from './index'

/**
 * Le plan est de la donnée écrite à la main : rien n'empêche de compter faux ou de
 * référencer une séance qui n'existe pas. Ces tests attrapent les deux.
 */

const compte = (id: Parameters<typeof planDe>[0]) => {
  const plan = planDe(id)
  const seances = JOURS.flatMap((j) => plan[j])
  return {
    total: seances.length,
    force: seances.filter((s) => s.startsWith('pecs')).length,
    mobilite: seances.filter((s) => s === 'mobilite').length,
    jours: JOURS.filter((j) => plan[j].length > 0).length,
  }
}

describe('les trois formules', () => {
  it('annoncent le nombre de séances qu\'elles contiennent vraiment', () => {
    for (const f of FORMULES) {
      expect(compte(f.id).total, `formule ${f.id}`).toBe(f.seances)
    }
  })

  it('ne référencent que des séances qui existent', () => {
    const connus = new Set(SEANCES.map((s) => s.id))
    for (const f of FORMULES) {
      for (const j of JOURS) {
        for (const id of planDe(f.id)[j]) {
          expect(connus.has(id), `${f.id}/${j}: ${id}`).toBe(true)
        }
      }
    }
  })

  it('gardent les pectoraux au minimum deux fois par semaine', () => {
    // Deux séances hebdomadaires est le plancher que la recherche demande.
    for (const f of FORMULES) {
      expect(compte(f.id).force, `formule ${f.id}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('vont bien du plus léger au plus soutenu', () => {
    const totaux = FORMULES.map((f) => compte(f.id).total)
    expect(totaux).toEqual([...totaux].sort((a, b) => a - b))
    const minutes = FORMULES.map((f) => f.minutes)
    expect(minutes).toEqual([...minutes].sort((a, b) => a - b))
  })

  it('laissent au moins un jour de repos', () => {
    for (const f of FORMULES) {
      expect(compte(f.id).jours, `formule ${f.id}`).toBeLessThan(7)
    }
  })

  it('ne collent jamais deux séances de force sur le même jour', () => {
    for (const f of FORMULES) {
      const plan = planDe(f.id)
      for (const j of JOURS) {
        const force = plan[j].filter((s) => s.startsWith('pecs')).length
        expect(force, `${f.id}/${j}`).toBeLessThanOrEqual(1)
      }
    }
  })

  it('retombent sur standard pour une formule inconnue', () => {
    expect(descriptionFormule('inexistante' as never).id).toBe('standard')
    expect(planDe('inexistante' as never)).toEqual(planDe('standard'))
  })
})

describe('semaine de décharge', () => {
  it('coupe les séries en semaine 5 et seulement en semaine 5', () => {
    expect(estSemaineDeDecharge(5)).toBe(true)
    expect(seriesDeLaSemaine(3, 5)).toBe(2)
    expect(seriesDeLaSemaine(2, 5)).toBe(1)
    for (const semaine of [1, 4, 6, 8]) {
      expect(estSemaineDeDecharge(semaine)).toBe(false)
      expect(seriesDeLaSemaine(3, semaine)).toBe(3)
    }
  })

  it('se répercute sur le découpage des séances', () => {
    const t = SEANCES.find((s) => s.id === 'pecs-a')!
    const normale = blocsDeSeance(t, 'salle', 4)
    const decharge = blocsDeSeance(t, 'salle', 5)
    expect(normale.map((b) => b.series)).toEqual([8, 8])
    expect(decharge.map((b) => b.series)).toEqual([5, 5])
  })

  it('épargne la mobilité, qui n\'a pas de charge à relâcher', () => {
    expect(dechargeConcerne('pecs')).toBe(true)
    expect(dechargeConcerne('abdos')).toBe(true)
    expect(dechargeConcerne('mobilite')).toBe(false)
    const mobilite = SEANCES.find((s) => s.id === 'mobilite')!
    expect(blocsDeSeance(mobilite, 'tapis', 5)).toEqual(blocsDeSeance(mobilite, 'tapis', 4))
  })
})

describe('le catalogue', () => {
  it('donne un exercice existant à chaque créneau, en salle comme sur tapis', () => {
    for (const s of SEANCES) {
      for (const slot of s.slots) {
        expect(exercice(slot.salle), `${s.id}/${slot.id} salle`).toBeDefined()
        expect(exercice(slot.tapis), `${s.id}/${slot.id} tapis`).toBeDefined()
      }
    }
  })

  it('ne réutilise aucun identifiant et ne cite que des sources connues', () => {
    expect(new Set(TOUS_EXERCICES.map((e) => e.id)).size).toBe(TOUS_EXERCICES.length)
    for (const e of TOUS_EXERCICES) expect(sourcesFor(e.sources).length, e.id).toBe(e.sources.length)
  })
})

describe('la routine pop-up', () => {
  const popup = SEANCES.find((s) => s.id === 'popup')!

  it('suit les répétitions de la vidéo', () => {
    expect(popup.slots.map((s) => (s.mode === 'max' ? 'max' : (s.repsParCote ?? s.reps?.[1])))).toEqual([10, 5, 'max', 10, 10, 5])
  })

  it('reste hors des formules et de la décharge', () => {
    for (const f of FORMULES) expect(JOURS.flatMap((j) => planDe(f.id)[j])).not.toContain('popup')
    expect(dechargeConcerne('popup')).toBe(false)
  })
})

describe('la routine de puissance', () => {
  const puissance = SEANCES.find((s) => s.id === 'puissance')!

  it('suit les répétitions de la vidéo', () => {
    expect(puissance.slots.map((s) => s.repsParCote ?? s.reps?.[1])).toEqual([5, 10, 5, 5, 5, 5, 10])
  })

  it('reste hors des formules et de la décharge', () => {
    for (const f of FORMULES) expect(JOURS.flatMap((j) => planDe(f.id)[j])).not.toContain('puissance')
    expect(dechargeConcerne('puissance')).toBe(false)
  })
})

describe('la routine de rotation', () => {
  const rotation = SEANCES.find((s) => s.id === 'rotation')!

  it('va près de l\'échec au poids du corps et vise 8 à 12 avec charge', () => {
    expect(rotation.slots.map((s) => s.reps ?? s.mode)).toEqual(['max', [8, 12], [8, 12], 'max-par-cote'])
  })

  it('reste hors des formules et de la décharge', () => {
    for (const f of FORMULES) expect(JOURS.flatMap((j) => planDe(f.id)[j])).not.toContain('rotation')
    expect(dechargeConcerne('rotation')).toBe(false)
  })
})
