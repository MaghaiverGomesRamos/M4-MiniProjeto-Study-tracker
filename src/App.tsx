import { useEffect, useMemo, useState } from "react"
import { api } from "./services/api"
import type { Session } from "./types/Session"
import { SessionForm } from "./components/SessionForm"
import { SessionList } from "./components/SessionList"
import "./App.css"

/**
 * Componente principal da aplicação
 * - Busca sessões da API
 * - Permite criar, concluir/desmarcar e remover sessões
 * - Alterna entre visualização de sessões ativas e concluídas
 */
function App() {
  // 📌 Estado das sessões
  const [sessions, setSessions] = useState<Session[]>([])

  // 📌 Estado de carregamento da API
  const [loading, setLoading] = useState(true)

  // 📌 Controla a visualização atual: 'active' ou 'completed'
  const [view, setView] = useState<"active" | "completed">("active")

  /**
   * 🔹 Hook useEffect
   * Busca sessões na API quando o componente monta
   */
  useEffect(() => {
    api.get("/sessions")
      .then(res => setSessions(res.data))
      .finally(() => setLoading(false))
  }, [])

  /**
   * 🔹 Adiciona uma sessão nova ao estado
   */
  function addSession(session: Session) {
    setSessions(prev => [...prev, session])
  }

  /**
   * 🔹 Alterna o estado 'completed' de uma sessão
   * - Atualiza na API
   * - Atualiza no estado local para refletir instantaneamente
   */
  function toggleCompleted(session: Session) {
    const updated = { ...session, completed: !session.completed }

    api.patch(`/sessions/${session.id}`, { completed: updated.completed })
      .then(() => {
        setSessions(prev =>
          prev.map(s => s.id === session.id ? updated : s)
        )
      })
  }

  /**
   * 🔹 Remove uma sessão
   * - Confirmação simples
   * - Remove da API e do estado local
   */
  function deleteSession(id: number) {
    if (!confirm("Remover sessão?")) return

    api.delete(`/sessions/${id}`).then(() => {
      setSessions(prev => prev.filter(s => s.id !== id))
    })
  }

  /**
   * 🔹 Hook useMemo
   * - Conta quantas sessões estão concluídas
   * - Atualiza somente quando 'sessions' muda
   */
  const completedCount = useMemo(() => {
    return sessions.filter(s => s.completed).length
  }, [sessions])

  /**
   * 🔹 Filtra sessões de acordo com a view
   */
  const filtered =
    view === "active"
      ? sessions.filter(s => !s.completed)
      : sessions.filter(s => s.completed)

  // 🔹 Loader simples
  if (loading) return <p>Carregando...</p>

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h1 className="logo">Study Tracker</h1>
        <p className="subtitle">Controle de estudos</p>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="main">
        {/* TOPBAR */}
        <div className="topbar">
          <button
            className={view === "active" ? "active" : ""}
            onClick={() => setView("active")}
          >
            Sessões Atuais
          </button>

          <button
            className={view === "completed" ? "active" : ""}
            onClick={() => setView("completed")}
          >
            Concluídas
          </button>

          {/* Contador de sessões concluídas */}
          <span className="counter">
            {completedCount} concluídas
          </span>
        </div>

        {/* Formulário só aparece para sessões ativas */}
        {view === "active" && (
          <SessionForm onAdd={addSession} />
        )}

        {/* Lista de sessões filtradas */}
        <SessionList
          sessions={filtered}
          onToggle={toggleCompleted}
          onDelete={deleteSession}
        />
      </div>
    </div>
  )
}

export default App