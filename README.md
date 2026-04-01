# Study Tracker

## 📌 Sobre o projeto

O Study Tracker é uma aplicação para registrar e acompanhar sessões de estudo.

O foco é ajudar estudantes a visualizar seu progresso de forma simples, separando o que já foi concluído do que ainda está pendente.

---

## 🚀 Funcionalidades

- Criar sessões de estudo
- Listar sessões
- Marcar como concluído
- Filtrar entre sessões ativas e concluídas
- Remover sessões
- Contador de sessões concluídas

---

## 🛠 Tecnologias

- React
- TypeScript
- Axios
- json-server
- CSS

---

## ▶️ Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
2. Rodar o front-end
npm run dev
3. Rodar a API
npx json-server --watch db.json --port 3001
⚠️ Decisões importantes
Remoção de sessões

Foi implementada uma confirmação antes da exclusão (confirm()), para evitar remoções acidentais.

🌐 Deploy

(https://m4-mini-projeto-study-tracker.vercel.app/)

📄 PRD

O Mini PRD está disponível no arquivo PRD.md