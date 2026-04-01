import type { Session } from "../types/Session"
import { SessionItem } from "./SessionItem"
import styles from "./SessionList.module.css"

interface Props {
  /**
   * Lista de sessões a serem exibidas.
   * Pode ser filtrada (ativas ou concluídas).
   */
  sessions: Session[]

  /**
   * Função passada para cada item que alterna
   * o estado de completado da sessão.
   */
  onToggle: (session: Session) => void

  /**
   * Função passada para cada item que remove a sessão.
   */
  onDelete: (id: number) => void
}

/**
 * Componente que renderiza uma lista de sessões.
 * Usa grid de 2 colunas no desktop e 1 coluna no mobile.
 * Se a lista estiver vazia, mostra uma mensagem amigável.
 */
export function SessionList({ sessions, onToggle, onDelete }: Props) {
  if (sessions.length === 0) {
    return <p className={styles.empty}>Nenhuma sessão registrada</p>
  }

  return (
    <ul className={styles.list}>
      {sessions.map(session => (
        <SessionItem
          key={session.id}
          session={session}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}