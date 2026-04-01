import type { Session } from "../types/Session"
import styles from "./SessionItem.module.css"

interface Props {
  /**
   * A sessão que será exibida no card.
   * Contém subject, topic, duration, completed e id.
   */
  session: Session

  /**
   * Função chamada quando o usuário clica para alternar
   * o estado de completado da sessão.
   */
  onToggle: (session: Session) => void

  /**
   * Função chamada quando o usuário clica para deletar a sessão.
   */
  onDelete: (id: number) => void
}

/**
 * Componente que renderiza uma sessão individual como card.
 * Mostra informações básicas, botão de concluir/desmarcar e botão de remover.
 */
export function SessionItem({ session, onToggle, onDelete }: Props) {
  return (
    <li className={`${styles.item} ${session.completed ? styles.completed : ""}`}>
      {/* Informações principais da sessão */}
      <span className={styles['item-info']}>
        {session.subject} - {session.topic || "Sem assunto"} ({session.duration} min)
      </span>

      {/* Ações da sessão */}
      <div className={styles['item-actions']}>
        <button
          className={styles['btn-complete']}
          onClick={() => onToggle(session)}
        >
          {session.completed ? "Desmarcar" : "Concluir"}
        </button>

        <button
          className={styles['btn-delete']}
          onClick={() => onDelete(session.id)}
        >
          Remover
        </button>
      </div>
    </li>
  )
}