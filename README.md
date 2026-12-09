# Todo List Avançada (`todo-react-avancado`)

Aplicação de lista de tarefas desenvolvida em React para praticar gerenciamento de estado com Context API, hook customizado para persistência em `localStorage`, otimização de renderizações com `useMemo` e `React.memo`, e estilização com abordagem Mobile First.

## Funcionalidades

- Adicionar novas tarefas (ignorando entradas vazias)
- Marcar e desmarcar tarefas como concluídas
- Remover tarefas
- Filtrar tarefas por **Todas**, **Pendentes** e **Concluídas**
- Persistência automática das tarefas no `localStorage` via hook customizado

## Tecnologias utilizadas

- **React** (`useState`, `useEffect`, `useCallback`, `useMemo`, `createContext`, `useContext`, `React.memo`)
- **Vite**
- **JavaScript (ES6+)**
- **CSS3** (abordagem Mobile First com Media Queries)

## Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/SEU_USUARIO/todo-react-avancado.git](https://github.com/SEU_USUARIO/todo-react-avancado.git)

2. Acesse a pasta do projeto:
    cd todo-react-avancado
3. Instale as dependências:
    npm install
4. Inicie o servidor de desenvolvimento:
    npm run dev
5. Abra no navegador o endereço exibido no terminal (geralmente http://localhost:5173).
