import { useEffect, useRef, useState } from 'preact/hooks'
import { Entete } from '../composants/communs'
import { Chevron, Coche, Croix, Lecture, Pause } from '../composants/icones'
import { Demonstration } from '../composants/demonstration'
import { BandeauPositions, aDesDessins } from '../composants/positions'
import { BOUTON_CERNE, BOUTON_PLEIN, FinSeance, bilanDeSeance } from '../composants/finSeance'
import { COULEUR_PROGRAMME, exerciceDuSlot, seance } from '../data'
import type { Slot } from '../data/types'
import { biper, garderEcranAllume, vibrer } from '../lib/appareil'
import type { SetLog } from '../lib/db'
import { modifier, useDonnees, viderLaFile } from '../lib/etat'
import { aller } from '../lib/routeur'
import { formatChrono } from '../lib/semaine'
import { useFond } from '../lib/fond'
import { useHauteurFenetre } from '../lib/fenetre'
import { positionDeReprise, type CreneauReprise } from '../lib/reprise'
import { Introuvable } from './ChoixLieu'

type Cote = 'droit' | 'gauche' | null

export function LecteurMobilite({ templateId }: { templateId: string }) {
  const d = useDonnees()
  const t = seance(templateId)

  // La position n'est PAS un état à part : elle se déduit du journal des étapes faites.
  // C'est ce qui rend l'écran juste après un aller-retour vers une fiche d'exercice,
  // qui démonte ce composant, et après une séance interrompue. Garder un i/serie/cote
  // en parallèle du journal, c'est se garantir qu'ils finiront par diverger.
  const reprise = d.enCours?.templateId === templateId ? d.enCours : undefined
  const [journal, setJournal] = useState<SetLog[]>(() => (reprise?.series ? [...reprise.series] : []))
  const debut = useRef(reprise?.debut ?? Date.now())

  const slots = t?.slots ?? []
  const etapes = creneaux(slots)
  const total = etapes.reduce((n, c) => n + c.series * c.etapesParSerie, 0)
  const fini = total > 0 && journal.length >= total

  const position = positionDeReprise(etapes, journal)
  const { creneau: i, serie, etape } = position

  const slot = slots[i]
  const ex = slot ? exerciceDuSlot(slot, 'tapis') : undefined
  const cote = coteDe(slot, etape)
  const chrono = estChrono(slot)
  const duree = slot && ex ? dureeDe(slot, d.progression.maintiens[ex.id]) : 0

  const [restant, setRestant] = useState(duree)
  const [enPause, setEnPause] = useState(false)
  // Le chrono ne démarre pas tout seul : on se met en place, puis on appuie.
  const [demarre, setDemarre] = useState(false)

  // Chaque étape repart de sa durée pleine. La clé couvre l'exercice, la série et le côté.
  const cle = `${i}-${serie}-${etape}`
  const cleVue = useRef(cle)
  useEffect(() => {
    if (cleVue.current === cle) return
    cleVue.current = cle
    setRestant(duree)
    setEnPause(false)
    setDemarre(false)
  }, [cle, duree])

  useEffect(() => {
    void garderEcranAllume(d.reglages.ecranAllume)
    return () => void garderEcranAllume(false)
  }, [d.reglages.ecranAllume])

  useHauteurFenetre()
  // En fin de séance, c'est l'encre : l'écran de fin ne peint pas le fond lui-même.
  useFond(fini ? 'var(--encre)' : COULEUR_PROGRAMME[t?.programme ?? 'mobilite'] ?? 'var(--papier)')

  const etapeSuivante = () => {
    if (!slot || !ex) return
    const entree: SetLog = {
      slotId: slot.id,
      exerciceId: ex.id,
      index: serie,
      at: Date.now(),
      ...(chrono ? { secondes: duree } : {}),
    }
    const suivant = [...journal, entree]
    setJournal(suivant)
    modifier((data) => {
      data.enCours = { id: `${templateId}-${debut.current}`, templateId, venue: 'tapis', debut: debut.current, series: suivant }
    })
    viderLaFile()
  }

  useEffect(() => {
    if (!chrono || !demarre || enPause || fini || restant <= 0) return
    const id = setTimeout(() => {
      const suivant = restant - 1
      if (suivant === 5) biper(d.reglages.sons, 660, 0.08)
      setRestant(suivant)
      if (suivant <= 0) {
        biper(d.reglages.sons)
        vibrer(d.reglages.vibration, [80, 60, 80])
        etapeSuivante()
      }
    }, 1000)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restant, enPause, demarre, chrono, fini])

  if (!t) return <Introuvable />
  if (fini) return <FinMobilite templateId={templateId} debut={debut.current} journal={journal} />
  if (!slot || !ex) return <Introuvable />

  const suivantEx = slots[i + 1] ? exerciceDuSlot(slots[i + 1]!, 'tapis') : undefined
  const avancement = chrono && duree > 0 ? ((duree - restant) / duree) * 100 : 0

  return (
    <div class="ecran lecteur" style={{ background: COULEUR_PROGRAMME[t.programme], color: 'var(--sur-couleur)' }}>
      <Entete
        surCouleur
        gauche={
          <button onClick={() => aller('/')} aria-label="Quitter" style={{ minHeight: 'var(--cible)', minWidth: 'var(--cible)', display: 'flex', alignItems: 'center' }}>
            <Croix />
          </button>
        }
        centre={`${t.nom} · ${i + 1} sur ${slots.length}`}
      />

      <div class="contenu" style={{ gap: 0 }}>
        {chrono ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginLeft: '-6px' }}>
              <span class="chiffre" style={{ fontSize: 'min(112px, calc(var(--hauteur-fenetre, 100dvh) * 0.13))', lineHeight: 0.88, letterSpacing: '-0.05em' }}>
                {restant < 60 ? restant : formatChrono(restant)}
              </span>
              {restant < 60 && <span style={{ fontSize: '20px', fontWeight: 600 }}>s</span>}
            </div>
            <div style={{ height: '8px', background: 'rgba(243,245,242,0.45)', borderRadius: '1px' }}>
              <div style={{ width: `${avancement}%`, height: '8px', background: 'var(--encre)', borderRadius: '1px' }} />
            </div>
            <div class="etiquette">
              {cote ? `Côté ${cote}${cote === 'droit' ? ' · puis côté gauche' : ''}` : `${duree} s`}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div class="chiffre" style={{ fontSize: 'min(112px, calc(var(--hauteur-fenetre, 100dvh) * 0.13))', lineHeight: 0.88, letterSpacing: '-0.05em', marginLeft: '-6px' }}>
              {repsAffichees(slot)}
            </div>
            <div class="etiquette">
              {cote ? `répétitions · côté ${cote}` : 'répétitions'}
              {slot.series > 1 ? ` · série ${serie + 1} sur ${slot.series}` : ''}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, paddingTop: '22px', paddingBottom: '10px' }}>
          <h2 style={{ fontSize: '28px' }}>{ex.nom}</h2>
          <p style={{ fontSize: '19px', lineHeight: 1.35, fontWeight: 500, textWrap: 'balance' }}>{ex.points[0]}</p>
          {ex.versions && (
            <div style={{ fontSize: '15px', lineHeight: 1.4 }}>
              <p><strong>Débutant</strong> · {ex.versions.debutant}</p>
              <p><strong>Avancé</strong> · {ex.versions.avance}</p>
            </div>
          )}
          <button
            onClick={() => aller(`/exercice/${ex.id}`)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', width: '100%', fontSize: '15px', fontWeight: 600, minHeight: 'var(--cible)' }}
          >
            La fiche de l'exercice
            <Chevron taille={16} />
          </button>
          {/* Les dessins passent devant la vidéo, comme au lecteur de force. Ici
              ils savent en plus de quel côté on travaille : quand l'écran annonce
              « côté droit », le membre qui travaille est dessiné à droite. */}
          {aDesDessins(ex.id) ? (
            <div style={{ flex: 1, minHeight: '120px', display: 'flex', alignItems: 'center' }}>
              <BandeauPositions ex={ex} cote={cote} />
            </div>
          ) : (
            ex.video?.youtubeId && (
              <div style={{ flex: 1, minHeight: '150px', display: 'flex' }}>
                <Demonstration ex={ex} cle={cle} />
              </div>
            )
          )}
        </div>

      </div>
      <div class="pied-lecteur">
          <div style={{ display: 'flex', alignItems: 'center', borderTop: '1.5px solid var(--encre)', padding: '14px 0 4px', fontSize: '15px', minHeight: '44px' }}>
            {suivantEx ? (
              <span>
                <span>À venir</span> · {suivantEx.nom}
              </span>
            ) : (
              <span>Dernier exercice de la séance</span>
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 104px', gap: '12px' }}>
            {chrono ? (
              !demarre ? (
                <button class="principal" style={{ justifyContent: 'center' }} onClick={() => setDemarre(true)}>
                  <Lecture couleur="var(--papier)" />
                  <span>Démarrer</span>
                </button>
              ) : (
                <button class="principal" style={{ justifyContent: 'center' }} onClick={() => setEnPause(!enPause)}>
                  {enPause ? <Lecture couleur="var(--papier)" /> : <Pause couleur="var(--papier)" />}
                  <span>{enPause ? 'Reprendre' : 'Pause'}</span>
                </button>
              )
            ) : (
              <button class="principal" style={{ justifyContent: 'center' }} onClick={etapeSuivante}>
                <Coche couleur="var(--papier)" />
                <span>Fait</span>
              </button>
            )}
            <button class="secondaire" onClick={etapeSuivante}>
              Passer
            </button>
          </div>
      </div>
    </div>
  )
}

/** Le lecteur de mobilité enregistre une entrée par côté. */
function creneaux(slots: Slot[]): CreneauReprise[] {
  return slots.map((s) => ({ id: s.id, series: s.series, etapesParSerie: s.mode.endsWith('par-cote') ? 2 : 1 }))
}

function estChrono(slot: Slot | undefined): boolean {
  return slot?.mode === 'temps-par-cote' || slot?.mode === 'temps'
}

/** « 10 », « 8–12 » quand la cible est une fourchette, « Max » quand il n'y en a pas. */
function repsAffichees(slot: Slot): string {
  if (slot.mode === 'max' || slot.mode === 'max-par-cote') return 'Max'
  if (slot.repsParCote !== undefined) return String(slot.repsParCote)
  const [bas, haut] = slot.reps ?? [0, 0]
  return bas === haut ? String(haut) : `${bas}–${haut}`
}

function coteDe(slot: Slot | undefined, etape: number): Cote {
  if (!slot || !slot.mode.endsWith('par-cote')) return null
  return etape === 1 ? 'gauche' : 'droit'
}

/**
 * Affiche dessinée par nous, iframe seulement à l'appui. Deux raisons : l'habillage
 * de YouTube (bouton rouge, « Watch on YouTube », titre en anglais) domine l'écran
 * alors qu'il n'est pas à nous, et une séance enchaîne onze exercices — autant de
 * lecteurs Google chargés pour rien si personne n'appuie.
 * `cle` remet l'affiche à chaque changement d'exercice.
 */

function dureeDe(slot: Slot, maintienEnregistre?: number): number {
  return maintienEnregistre ?? slot.secondes ?? 30
}

function FinMobilite({ templateId, debut, journal }: { templateId: string; debut: number; journal: SetLog[] }) {
  const [enregistre, setEnregistre] = useState(false)

  const noter = (facile: boolean) => {
    modifier((data) => {
      data.seances.push({ id: `${templateId}-${debut}`, templateId, venue: 'tapis', debut, fin: Date.now(), series: journal })
      for (const s of journal) {
        if (!s.secondes) continue
        const faciles = facile ? (data.progression.faciles[s.exerciceId] ?? 0) + 1 : 0
        data.progression.faciles[s.exerciceId] = faciles
        if (faciles >= 2) {
          const paliers = [20, 30, 45, 60]
          const actuel = data.progression.maintiens[s.exerciceId] ?? s.secondes
          const idx = paliers.indexOf(actuel)
          if (idx >= 0 && idx < paliers.length - 1) {
            data.progression.maintiens[s.exerciceId] = paliers[idx + 1]!
            data.progression.faciles[s.exerciceId] = 0
          }
        }
      }
      delete data.enCours
    })
    viderLaFile()
    setEnregistre(true)
    setTimeout(() => aller('/'), 400)
  }

  const minutes = Math.max(1, Math.round((Date.now() - debut) / 60000))
  // La question ne sert qu'à allonger les maintiens. Une séance sans aucun chrono
  // n'a rien à en faire : on l'enregistre, sans demander pour rien.
  const chronometree = journal.some((s) => s.secondes)
  const pleines = new Set(journal.map((j) => j.exerciceId)).size

  // La réponse clôt l'écran : c'est elle qui enregistre la séance, donc pas de
  // bouton « Revenir » qui permettrait de partir sans l'avoir donnée.
  if (!chronometree)
    return (
      <FinSeance bilan={bilanDeSeance(pleines, minutes)}>
        <button disabled={enregistre} onClick={() => noter(false)} style={{ ...BOUTON_PLEIN, opacity: enregistre ? 0.4 : 1 }}>
          Enregistrer la séance
        </button>
      </FinSeance>
    )

  return (
    <FinSeance bilan={bilanDeSeance(pleines, minutes)}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '6px', borderTop: '1px solid rgba(243,245,242,0.3)' }}>
        {/* Une question fermée et deux réponses qui lui répondent, sans rien
            expliquer : à ce moment-là on veut ranger son tapis, pas lire la règle
            de progression. La conséquence — deux « facile » de suite et la durée
            monte d'un palier — se voit à la séance suivante. */}
        <h3 style={{ color: 'var(--papier)', paddingTop: '8px' }}>C'était facile ?</h3>
        <button disabled={enregistre} onClick={() => noter(true)} style={{ ...BOUTON_PLEIN, opacity: enregistre ? 0.4 : 1 }}>
          Oui, c'était facile
        </button>
        <button disabled={enregistre} onClick={() => noter(false)} style={{ ...BOUTON_CERNE, opacity: enregistre ? 0.4 : 1 }}>
          Non, c'était dur
        </button>
      </div>
    </FinSeance>
  )
}
