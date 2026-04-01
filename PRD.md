
# PRD — Study Tracker

## Problema

Usuários que estudam de forma independente têm dificuldade em visualizar o que já foi estudado e o que ainda está pendente.  
Com o tempo, isso gera uma sensação de falta de progresso, mesmo quando existe esforço constante.

Esse problema é comum em pessoas que estudam programação ou para provas, onde o conteúdo é dividido em várias sessões pequenas e distribuídas ao longo dos dias.

Sem um controle simples e visual, o estudante tende a:
- esquecer o que já estudou
- perder consistência
- não ter clareza de evolução

---

## Usuário

O sistema é voltado para estudantes autodidatas, principalmente:

- Pessoas estudando programação
- Usuários que estudam após o trabalho
- Quem organiza o estudo por sessões curtas (30–90 minutos)

Esse usuário normalmente não usa ferramentas complexas, e precisa de algo rápido e direto.

---

## Solução

A solução proposta é um sistema simples de registro de sessões de estudo, com foco em acompanhamento visual do progresso.

Funcionalidades essenciais:

### 1. Registro de sessão
Permite cadastrar:
- matéria
- assunto
- duração

Sem isso, o sistema não teria base de dados.

---

### 2. Listagem de sessões
Exibe todas as sessões registradas.

Sem isso, o usuário não consegue visualizar seu histórico.

---

### 3. Marcar como concluído
Permite alterar o estado da sessão.

Sem isso, não existe controle de progresso.

---

### 4. Separação entre sessões ativas e concluídas
Organiza visualmente o que ainda está pendente e o que já foi finalizado.

Sem isso, a visualização fica confusa.

---

### 5. Remoção de sessões
Permite excluir registros irrelevantes.

Sem isso, o sistema acumula dados inúteis.

---

## Decisões técnicas

### API

A API foi construída com json-server, simulando um backend REST.

Entidade principal:

Session:
- id
- subject
- topic
- duration
- completed
- createdAt

---

### Operações utilizadas

- GET /sessions  
  → Buscar todas as sessões

- POST /sessions  
  → Criar nova sessão

- PATCH /sessions/:id  
  → Atualizar status (concluído)

- DELETE /sessions/:id  
  → Remover sessão

---

### Estrutura do front-end

- Componentes separados por responsabilidade
- Serviços de API isolados
- Tipagem com TypeScript
- Estado gerenciado com hooks

---

## Considerações finais

A solução prioriza simplicidade e clareza visual, evitando complexidade desnecessária.  
O objetivo não é substituir ferramentas completas de produtividade, mas oferecer um controle rápido e eficiente do progresso de estudo.