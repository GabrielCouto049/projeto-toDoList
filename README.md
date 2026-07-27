<div align="center">

# FocusTask

**Organize suas tarefas com foco e eficiencia.**

Uma aplicacao de gerenciamento de tarefas desenvolvida com React, TypeScript e Tailwind CSS,
projetada para ajudar voce a organizar seu dia a dia com facilidade.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)

</div>

---

## Preview

<div align="center">

![preview do projeto](./src/assets/preview.png)

</div>

## Tecnologias

- **React 19** — Biblioteca para construcao de interfaces
- **TypeScript** — Tipagem estatica para codigo mais robusto
- **Tailwind CSS v4** — Framework de estilizacao utilitario
- **Vite** — Build tool rapido e moderno
- **shadcn/ui** — Componentes de UI acessiveis e customizaveis
- **Radix UI** — Primitivas acessiveis para Dialogs
- **Lucide React** — Biblioteca de icones
- **date-fns** — Utilitarios para manipulacao de datas
- **Bun** — Gerenciador de pacotes

## Funcionalidades

- **Criar tarefas** — Adicione novas tarefas com titulo, prioridade, categoria e datas
- **Editar tarefas** — Atualize as informacoes de qualquer tarefa
- **Excluir tarefas** — Remova tarefas com confirmacao de exclusao
- **Marcar como concluida** — Checkbox com efeito visual de conclusao
- **Busca por titulo** — Encontre tarefas rapidamente pelo nome
- **Filtrar por status** — Todas, Em Progresso, Proximas, Concluidas
- **Filtrar por categoria** — 25 categorias disponveis (Trabalho, Estudos, Saude, etc.)
- **Filtrar por prioridade** — 5 niveis de prioridade (Muito Baixa a Urgente)
- **Ordenacao** — Ordene por titulo (A-Z/Z-A) ou por data
- **Sistema de status automatico** — Status calculado com base nas datas da tarefa
- **Dark Mode** — Tema escuro com persistencia
- **Persistencia local** — Tarefas salvas no localStorage do navegador
- **Validacao de formulario** — Validacao completa com feedback de erros
- **Calendario integrado** — Selecao de datas via calendario popup

## Instalacao

Clone o repositorio:

```bash
git clone https://github.com/gabrielcouto/projeto-toDoList.git
```

Entre na pasta do projeto:

```bash
cd projeto-toDoList
```

Instale as dependencias (com Bun):

```bash
bun install
```

## Executando

Inicie o servidor de desenvolvimento:

```bash
bun run dev
```

A aplicacao estara disponivel em `http://localhost:5173`.

### Outros comandos

| Comando | Descricao |
|---|---|
| `bun run dev` | Inicia o servidor de desenvolvimento |
| `bun run build` | Gera o build de producao |
| `bun run preview` | Visualiza o build de producao |

## Estrutura do Projeto

```
src/
├── assets/              # Imagens e ilustracoes
├── styles/              # Estilos globais e tema customizado
├── types/               # Definicoes de tipos TypeScript
├── libs/                # Utilitarios (cores, icones, cn)
├── utils/               # Logica pura (validacao, datas, organizacao)
├── reducers/            # Reducer para gerenciamento de estado
├── hooks/               # Hooks customizados (useTask, useUI)
├── context/             # Context API e Provider global
├── layouts/             # Layout principal da aplicacao
└── components/
    ├── ui/              # Componentes base (shadcn/ui)
    ├── formComponents/  # Campos do formulario
    ├── taskList/        # Componentes da lista e dialogs
    ├── header/          # Componentes do cabecalho
    ├── Header.tsx       # Barra superior com busca
    ├── Menu.tsx         # Sidebar de navegacao
    ├── Modal.tsx        # Modal generico
    └── TaskForm.tsx     # Formulario de tarefas
```

## Objetivo

Este projeto foi desenvolvido para praticar e consolidar conceitos de:

- **React 19** — Componentes, hooks e ciclo de vida
- **Context API + useReducer** — Gerenciamento de estado global
- **TypeScript** — Tipagem estatica e interfaces
- **Tailwind CSS v4** — Estilizacao utilitaria e responsiva
- **shadcn/ui** — Componentes de UI modernos e acessiveis
- **Manipulacao de datas** — Validacao e formatacao com date-fns
- **Persistencia de dados** — Armazenamento local com localStorage
- **Arquitetura de componentes** — Organizacao e reutilizacao de codigo

## Features Futuras

- [ ] Drag and drop para reordenar tarefas
- [ ] Notificacoes e lembretes
- [ ] Estatisticas e graficos de produtividade
- [ ] Atalhos de teclado
- [ ] Feedback visual para tarefas adicionadas e atualizadas
- [ ] Labels para ordenacoes (A-Z, hoje, amanha, etc.)
- [ ] Pastas de tarefas (Projetos)
- [ ] Horarios nas tarefas
- [ ] Versao responsiva para celular
- [ ] Melhorias de acessibilidade
- [ ] Refatoracao de codigo e UI

## Contribuindo

Contribuicoes sao muito bem-vindas! Se voce encontrou um bug, tem uma sugestao de melhoria ou quer adicionar uma nova funcionalidade, fique a vontade para abrir uma **issue** ou enviar um **pull request**.

1. Faca o fork do repositorio
2. Crie uma branch para sua feature (`git checkout -b feature/nome-da-feature`)
3. Commit suas mudancas (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nome-da-feature`)
5. Abra um Pull Request

## Licenca

Este projeto esta sob a licenca MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
