import { useState } from "react"
import { api } from "../services/api"
import type { Session } from "../types/Session"
import styles from "./SessionForm.module.css"

interface Props {
  /**
   * Função chamada após a criação de uma nova sessão.
   * Recebe a sessão criada como parâmetro.
   */
  onAdd: (session: Session) => void
}

/**
 * Componente de formulário para criar uma nova sessão de estudo.
 * Contém campos de matéria, assunto e duração, além do botão de envio.
 * Valida campos obrigatórios e envia os dados para a API.
 */
export function SessionForm({ onAdd }: Props) {
  // Estados controlados do formulário
  const [subject, setSubject] = useState("")
  const [topic, setTopic] = useState("")
  const [duration, setDuration] = useState("")

  /**
   * Função chamada ao submeter o formulário.
   * Monta o objeto da nova sessão e faz a chamada à API.
   */
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // Cria o objeto sem o id (gerado pela API)
    const newSession: Omit<Session, "id"> = {
      subject,
      topic,
      duration: Number(duration),
      completed: false,
      createdAt: new Date().toISOString()
    }

    // Chamada POST à API para criar a sessão
    api.post("/sessions", newSession)
      .then(response => {
        // Atualiza a lista no componente pai
        onAdd(response.data)

        // Limpa campos do formulário
        setSubject("")
        setTopic("")
        setDuration("")
      })
      .catch(() => {
        // Feedback simples de erro
        alert("Erro ao criar sessão")
      })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* Campo Matéria */}
      <div className={styles['form-group']}>
        <label htmlFor="subject">Matéria</label>
        <input
          id="subject"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          required
        />
      </div>

      {/* Campo Assunto */}
      <div className={styles['form-group']}>
        <label htmlFor="topic">Assunto</label>
        <input
          id="topic"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          required
        />
      </div>

      {/* Campo Duração */}
      <div className={styles['form-group']}>
        <label htmlFor="duration">Duração (min)</label>
        <input
          id="duration"
          type="number"
          value={duration}
          onChange={e => setDuration(e.target.value)}
          required
        />
      </div>

      {/* Botão de envio */}
      <button type="submit">Adicionar sessão</button>
    </form>
  )
}