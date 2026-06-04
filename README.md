# DevMovies 🎬

Aplicação frontend desenvolvida com React + TypeScript que consome a API do TMDB para exibição, busca e filtragem de filmes em tempo real.

O projeto foi construído com foco em componentização, organização de arquitetura frontend e gerenciamento de estado utilizando boas práticas modernas do ecossistema React.

---

## ✨ Funcionalidades

* Busca dinâmica de filmes
* Filtro por gênero
* Paginação de resultados
* Modal com detalhes do filme
* Exibição de nota e data de lançamento
* Layout responsivo
* Consumo de API REST
* Estrutura escalável de componentes

---

## 🧠 Conceitos praticados

Este projeto foi utilizado para aprofundar conceitos fundamentais de frontend moderno:

* Componentização
* Props
* State management com `useState`
* Side effects com `useEffect`
* Tipagem com TypeScript
* Renderização condicional
* Filtros e manipulação de arrays
* Arquitetura de pastas
* Responsividade
* Fluxo de dados no React

---

## 🛠️ Stack utilizada

| Tecnologia | Finalidade             |
| ---------- | ---------------------- |
| React      | Interface da aplicação |
| TypeScript | Tipagem e segurança    |
| Vite       | Build tool             |
| CSS3       | Estilização            |
| TMDB API   | Fonte de dados         |

---

## 📁 Estrutura do projeto

```bash
src/
│
├── components/
│   ├── MovieCard.tsx
│   ├── MovieModal.tsx
│   ├── Pagination.tsx
│   ├── SearchBar.tsx
│   └── SideBar.tsx
│
├── services/
│   └── Tmdb.ts
│
├── types/
│   └── Movie.ts
│
├── utils/
│   └── genres.ts
│
├── App.tsx
└── App.css
```

---

## ⚙️ Instalação

Clone o projeto:

```bash
git clone https://github.com/seu-user/devmovies.git
```

Entre na pasta:

```bash
cd devmovies
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npm run dev
```

---

## 🔑 Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```env
VITE_TMDB_API_KEY=SUA_API_KEY
```

A chave pode ser obtida em:

https://www.themoviedb.org/settings/api

---

## 📸 Preview

<img src="./preview.png" width="100%" />

---

## 🚀 Melhorias futuras

* Integração com autenticação
* Favoritos
* Infinite Scroll
* Trailer dos filmes
* Página individual por filme
* Dark/Light Mode
* Busca diretamente na API
* Skeleton loading

---

## 👨‍💻 Autor

Desenvolvido por Danilo Potrich.
