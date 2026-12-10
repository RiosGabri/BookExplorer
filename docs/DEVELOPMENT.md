# Plano de desenvolvimento — BookExplorer

Este documento organiza a implementação do BookExplorer em etapas. A ordem começa pela consulta ao catálogo e evolui para a estante pessoal, os recursos complementares e a preparação da aplicação para publicação.

## 1. Objetivo e escopo

Construir uma aplicação frontend com React e TypeScript que permita pesquisar livros na Open Library e organizar uma biblioteca pessoal no navegador.

### Decisões para a primeira versão

- Não haverá backend próprio nem autenticação.
- Os dados bibliográficos serão consultados na Open Library.
- Os dados particulares do usuário serão persistidos no `localStorage`.
- A aplicação não tentará reproduzir todas as informações do catálogo: exibirá os dados relevantes que estiverem disponíveis.
- O projeto começará com um conjunto pequeno de funcionalidades e receberá recursos adicionais depois que o fluxo principal estiver estável.

### Escopo mínimo (MVP)

1. Pesquisar livros.
2. Exibir resultados e detalhes de um livro.
3. Adicionar e remover livros da estante.
4. Alterar o status de leitura.
5. Manter a estante após recarregar a página.

Avaliações, anotações, progresso, filtros avançados e estatísticas podem ser desenvolvidos depois que o MVP estiver funcionando.

---

## Etapa 1 — Preparação do projeto

**Objetivo:** criar a base da aplicação e deixar o ambiente pronto para desenvolver.

Atividades:

- Criar o projeto React com TypeScript utilizando Vite.
- Configurar o controle de versão e os scripts de desenvolvimento e build.
- Adicionar React Router para a navegação.
- Definir uma identidade visual inicial: cores, tipografia, espaçamentos e estilo dos componentes.
- Criar a estrutura inicial de navegação e páginas, sem implementar ainda todas as funcionalidades.

**Entrega:** aplicação executando localmente, com navegação inicial e configuração de build funcionando.

**Critério de conclusão:** o projeto inicia sem erros e permite navegar entre as páginas principais, mesmo que ainda estejam vazias.

## Etapa 2 — Integração com a Open Library

**Objetivo:** consultar o catálogo e transformar as respostas da API em dados utilizáveis pela aplicação.

Atividades:

- Estudar os parâmetros da Search API e selecionar somente os campos necessários.
- Implementar a pesquisa por título, autor ou termo livre.
- Definir tipos TypeScript para os dados recebidos e para os dados normalizados pela aplicação.
- Tratar respostas vazias, falhas de rede e respostas inesperadas.
- Implementar estados de carregamento e mensagens de erro.
- Configurar TanStack Query para gerenciar consultas e cache.
- Evitar chamadas a cada tecla digitada utilizando debounce na pesquisa.

Exemplo de consulta inicial:

```text
https://openlibrary.org/search.json?q=dom+casmurro&fields=key,title,author_name,first_publish_year,cover_i,edition_count&limit=20&page=1
```

A resposta da busca representa principalmente obras (*works*), não necessariamente uma edição específica. Uma mesma obra pode possuir várias edições, com capas, editoras, idiomas e anos diferentes. Essa distinção deve ser considerada ao exibir os dados.

**Entrega:** pesquisa funcional que retorna uma lista de livros e apresenta estados de carregamento, vazio e erro.

**Critério de conclusão:** o usuário consegue realizar uma pesquisa e visualizar resultados sem que a interface quebre quando algum campo estiver ausente.

## Etapa 3 — Catálogo e página de detalhes

**Objetivo:** permitir explorar os resultados e consultar informações de um livro.

Atividades:

- Criar os componentes visuais de resultado, incluindo capa, título, autor e ano quando disponíveis.
- Implementar uma imagem alternativa para livros sem capa.
- Criar uma página de detalhes acessível por uma rota própria.
- Consultar os dados adicionais da obra quando necessário, usando seu identificador da Open Library.
- Exibir informações disponíveis, como descrição, assuntos e edições, sem presumir que todos os livros tenham os mesmos campos.
- Incluir um link para a página correspondente na Open Library.

Para capas, utilizar a Covers API. Exemplo de formato para uma imagem identificada pelo ID da capa:

```text
https://covers.openlibrary.org/b/id/{cover_id}-M.jpg
```

**Entrega:** catálogo navegável e página de detalhes para cada obra.

**Critério de conclusão:** é possível sair dos resultados, abrir um livro e voltar à pesquisa sem perder desnecessariamente o contexto.

## Etapa 4 — Estante pessoal

**Objetivo:** permitir que o usuário organize os livros que deseja acompanhar.

Atividades:

- Definir um modelo local para representar um livro salvo e suas informações pessoais.
- Utilizar um identificador estável da Open Library para evitar registros duplicados.
- Implementar a ação de adicionar um livro à estante.
- Permitir remover um livro.
- Criar os status **Quero ler**, **Lendo** e **Concluídos**.
- Permitir alterar o status de um livro salvo.
- Persistir as alterações no `localStorage`.
- Carregar os dados salvos quando a aplicação for aberta novamente.

É importante separar os dados bibliográficos vindos da API das informações particulares do usuário. Por exemplo: o título e o autor vêm do catálogo; o status de leitura é definido pelo usuário.

**Entrega:** estante pessoal funcional, com os três status e persistência local.

**Critério de conclusão:** adicionar, alterar e remover livros funciona; os dados continuam disponíveis depois de atualizar ou reabrir a aplicação no mesmo navegador.

## Etapa 5 — Recursos de acompanhamento de leitura

**Objetivo:** enriquecer o uso da estante sem aumentar a dependência da API externa.

Atividades:

- Adicionar avaliação pessoal.
- Permitir escrever e editar anotações sobre um livro.
- Registrar progresso de leitura, por exemplo, páginas lidas e total de páginas quando essa informação estiver disponível.
- Validar os valores informados pelo usuário.
- Permitir filtrar a estante por status e ordenar os livros.

**Entrega:** estante com informações pessoais e ferramentas básicas de organização.

**Critério de conclusão:** as informações de acompanhamento podem ser criadas, editadas e persistidas corretamente.

## Etapa 6 — Pesquisa e organização avançadas

**Objetivo:** tornar a descoberta e a organização de livros mais eficientes.

Atividades:

- Implementar paginação dos resultados da API.
- Adicionar filtros disponíveis e úteis, como autor, idioma ou assunto, conforme os campos retornados.
- Permitir ordenar os resultados quando a API oferecer uma ordenação adequada.
- Melhorar a experiência de pesquisa com debounce, indicação do termo pesquisado e opção para limpar filtros.
- Garantir que mudanças de página e filtros atualizem os resultados corretamente.

**Entrega:** pesquisa com paginação e controles de refinamento.

**Critério de conclusão:** o usuário consegue explorar resultados além da primeira página e combinar os filtros implementados sem inconsistências.

## Etapa 7 — Estatísticas e acabamento

**Objetivo:** concluir a experiência de uso e preparar o projeto para publicação.

Atividades:

- Criar um resumo da estante: quantidade de livros por status e livros concluídos.
- Avaliar a inclusão de metas ou desafios de leitura como recurso opcional.
- Revisar estados vazios, erros, mensagens de confirmação e carregamento.
- Verificar responsividade em telas menores.
- Melhorar acessibilidade: navegação por teclado, rótulos, foco visível e textos alternativos.
- Testar os principais fluxos e casos de erro.
- Revisar o build de produção e publicar a aplicação.

**Entrega:** aplicação revisada, responsiva, testada e publicada.

**Critério de conclusão:** os fluxos principais funcionam em diferentes tamanhos de tela, sem erros conhecidos que impeçam o uso.

---

## Cuidados durante o desenvolvimento

### Uso responsável da Open Library

- A Search API permite solicitar vários resultados em uma única chamada. Prefira isso a realizar uma requisição separada para cada livro da lista.
- Solicite somente os campos necessários; pedir todos os campos pode gerar respostas grandes.
- Utilize cache e debounce para evitar chamadas repetidas durante a pesquisa.
- Não faça coleta em massa nem carregue metadados de todo o catálogo.
- A documentação informa um limite padrão de uma requisição por segundo para chamadas não identificadas e recomenda identificar aplicações que façam uso frequente. Como o projeto é frontend, não tente definir manualmente o cabeçalho `User-Agent` do navegador. Caso o uso evolua para tráfego frequente ou maior escala, reavalie a necessidade de um backend intermediário.

### Dados incompletos

A Open Library é um catálogo colaborativo e a disponibilidade de metadados varia. A aplicação deve prever capas ausentes, autores não informados, descrições indisponíveis e datas incompletas. Não substitua essas ausências por informações inventadas.

### Persistência local

O `localStorage` é suficiente para a primeira versão, mas os registros ficam somente no navegador utilizado. Limpar os dados do navegador pode apagar a estante. Sincronização entre dispositivos, contas e backup remoto ficam fora do escopo inicial.

## Referências

- [Open Library — APIs e orientações de uso](https://openlibrary.org/developers/api)
- [Open Library — Search API](https://openlibrary.org/dev/docs/api/search)
- [Open Library — Covers API](https://openlibrary.org/dev/docs/api/covers)
- [React — documentação](https://react.dev/)
- [TypeScript — documentação](https://www.typescriptlang.org/docs/)
- [Vite — documentação](https://vite.dev/guide/)
- [React Router — documentação](https://reactrouter.com/)
- [TanStack Query — documentação](https://tanstack.com/query/latest/docs/framework/react/overview)
