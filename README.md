# BookExplorer

Catálogo de livros e organizador pessoal de leitura.

O **BookExplorer** é uma aplicação web para pesquisar livros, consultar informações bibliográficas e organizar uma estante pessoal. A ideia é combinar dados obtidos de uma API pública com informações de leitura registradas pelo próprio usuário.

## Funcionalidades planejadas

- Pesquisar livros por título, autor ou outros termos.
- Consultar informações como autores, ano de publicação, descrição e capa, quando disponíveis.
- Visualizar uma página com os detalhes de cada livro.
- Adicionar livros à estante pessoal.
- Organizar a leitura em categorias: **Quero ler**, **Lendo** e **Concluídos**.
- Registrar informações pessoais, como avaliação, progresso e anotações.
- Filtrar e ordenar os livros da estante.

## Tecnologias

- **React** — construção da interface.
- **TypeScript** — tipagem e organização do código.
- **Vite** — ambiente de desenvolvimento e build.
- **React Router** — navegação entre páginas.
- **TanStack Query** — consultas, cache e estados de carregamento da API.
- **Open Library API** — fonte de dados bibliográficos.
- **localStorage** — persistência inicial da estante pessoal no navegador.

As bibliotecas podem ser ajustadas durante o desenvolvimento, conforme as necessidades do projeto.

## Fonte de dados

O catálogo será consultado pela [Open Library API](https://openlibrary.org/developers/api). A aplicação utilizará principalmente a [Search API](https://openlibrary.org/dev/docs/api/search) para encontrar livros e a [Covers API](https://openlibrary.org/dev/docs/api/covers) para exibir capas.

Os dados disponíveis variam de livro para livro. Algumas obras podem não ter capa, descrição, ano de publicação ou outros metadados. A interface deve lidar com essas ausências sem comprometer a navegação.

## Dados pessoais

Na primeira versão, a estante, o progresso de leitura, as avaliações e as anotações serão salvos no `localStorage` do navegador. Isso significa que os dados ficam vinculados ao navegador e ao dispositivo utilizados: não haverá conta de usuário nem sincronização entre dispositivos.

## Executar localmente

Depois de clonar o repositório e instalar as dependências:

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Documentação do projeto

O planejamento de implementação está em [`DEVELOPMENT.md`](./DEVELOPMENT.md), organizado por etapas e entregas.

## Créditos e atribuições

Este projeto utiliza a [Open Library API](https://openlibrary.org/developers/api) para consultar informações bibliográficas e a [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers) para exibir capas de livros.

As capas são carregadas diretamente dos servidores da Open Library, sem serem armazenadas neste repositório. Os direitos sobre as imagens pertencem aos respectivos titulares. Sempre que possível, a aplicação deve oferecer um link para a página correspondente da obra na Open Library.

O BookExplorer é um projeto independente, desenvolvido para fins educacionais e de portfólio, sem vínculo oficial com a Open Library ou o Internet Archive.

## Observações sobre a API

A Open Library orienta que suas APIs sejam utilizadas para consultas pontuais em benefício de usuários, recomenda armazenar respostas em cache e desaconselha a coleta em massa de dados. O projeto deve evitar requisições desnecessárias, especialmente ao exibir listas de resultados.

- [Open Library — orientações de uso e limites](https://openlibrary.org/developers/api)
- [Open Library — Search API](https://openlibrary.org/dev/docs/api/search)
- [Open Library — Covers API](https://openlibrary.org/dev/docs/api/covers)