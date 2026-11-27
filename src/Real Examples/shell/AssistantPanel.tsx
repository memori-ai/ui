import React, { useEffect, useRef } from 'react'
import { RotateCcw, X } from 'lucide-react'
import { Button } from '../../components/Button'
import { Tooltip } from '../../components/Tooltip'
import { AgentAvatar } from './AppSidebar'
import {
  AgentChatComposer,
  AgentChatLog,
  useAgentChat,
  type ChatScript,
} from './agentChat'
import type { ShellAgent } from './navigation'
import s from './layouts.module.css'

export const MANUELA: ShellAgent = {
  id: 'manuela',
  name: 'Manuela',
  initials: 'M',
  coverColor: 'linear-gradient(160deg, #3cc8d8 0%, #2f8fc4 45%, #7b3fa6 100%)',
}

const MANUELA_SCRIPT: ChatScript = {
  greeting:
    'Ciao, sono Manuela! Chiedimi qualsiasi cosa sulla piattaforma: come creare un Agente, caricare contenuti, pubblicarlo su un sito o leggere le statistiche.',
  reply: text => {
    if (/ciao|salve|buongiorno|buonasera/i.test(text)) {
      return 'Ciao! Su cosa ti serve una mano?'
    }
    if (/crea|nuovo agente/i.test(text)) {
      return 'Da «I miei agenti» premi «Crea Agente»: scegli nome, lingua e modello, poi aggiungi i contenuti dalla sezione Conoscenza.'
    }
    if (/pubblic|sito|embed|integra/i.test(text)) {
      return 'Apri l’Agente e vai in Pubblicazione › Integrazioni: lì trovi lo snippet da incollare nel sito e i canali disponibili.'
    }
    if (/credit|consum|prezz|cost/i.test(text)) {
      return 'I crediti residui sono nel menu utente in alto a destra; da «Consumi» vedi il dettaglio per Agente e per periodo.'
    }
    return `Bella domanda: «${text.trim()}». Nella versione reale qui risponderei con la documentazione della piattaforma.`
  },
}

/**
 * “Chiedi a Manuela”: the platform helper Agent, docked to the right like the
 * Prova panel. Opened from the header, available on every page.
 */
export function AssistantPanel({ onClose }: { onClose: () => void }) {
  const chat = useAgentChat('prova', MANUELA.name, MANUELA_SCRIPT)
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    panelRef.current?.querySelector('textarea')?.focus()
    return () => opener?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' &&
        panelRef.current?.contains(document.activeElement)
      ) {
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <aside
      ref={panelRef}
      id="assistant-panel"
      className={s.testPanel}
      aria-label="Chiedi a Manuela"
    >
      <div className={s.testPanelHead}>
        <AgentAvatar agent={MANUELA} />
        <span className={s.testPanelTitle}>
          Manuela
          <span className={s.assistantRole}>Assistente della piattaforma</span>
        </span>
        <Tooltip content="Ricomincia la conversazione">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            ariaLabel="Ricomincia la conversazione"
            icon={
              <RotateCcw
                size={16}
                aria-hidden
              />
            }
            onClick={chat.reset}
          />
        </Tooltip>
        <Tooltip content="Chiudi">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            ariaLabel="Chiudi la chat con Manuela"
            icon={
              <X
                size={18}
                aria-hidden
              />
            }
            onClick={onClose}
          />
        </Tooltip>
      </div>

      <AgentChatLog
        chat={chat}
        agentName={MANUELA.name}
        className={s.testPanelLog}
      />

      <div className={s.testPanelFoot}>
        <AgentChatComposer
          chat={chat}
          showReset={false}
          placeholder="Chiedi qualsiasi cosa sulla piattaforma…"
        />
      </div>
    </aside>
  )
}
