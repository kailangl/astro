
# Blueprint do Projeto de Poesias e Livros

## Visão Geral

Este projeto é um site de portfólio para um escritor, apresentando suas poesias e livros. O site é construído com Astro.js e focado em um design minimalista, moderno e de alto desempenho, com suporte a Markdown para o conteúdo e um modo escuro para preferência do usuário.

## Design e Estilo (Implementado)

O design é moderno, limpo e profissional, com foco na legibilidade e na experiência do usuário.

*   **Paleta de Cores:**
    *   **Modo Claro:** Fundo branco (`#FFFFFF`), texto principal em cinza escuro (`#333333`), e um azul primário (`#2F80ED`).
    *   **Modo Escuro (a ser implementado):** Fundo escuro, texto claro e cores de destaque ajustadas para o tema.
*   **Tipografia:**
    *   **Títulos:** "Playfair Display" (serifa).
    *   **Corpo:** "Inter" (sans-serif).
*   **Layout:**
    *   Layout em grade responsivo para a exibição de conteúdo.
    *   Cards com sombras sutis e cantos arredondados para um efeito "flutuante".
*   **Componentes:**
    *   Cabeçalho e rodapé consistentes.
    *   Cards interativos com efeitos de `hover`.

## Funcionalidades

### Conteúdo com Markdown (Plano)
*   **Renderização:** O conteúdo das páginas de poesias e livros será escrito em Markdown e renderizado para HTML dinamicamente.
*   **Biblioteca:** A biblioteca `marked` será utilizada para a conversão de Markdown.
*   **Estilização:** O conteúdo renderizado (`prose`) será estilizado para garantir uma ótima legibilidade, compatível com o design geral do site.

### Modo Escuro (Plano)
*   **Implementação:** Será implementado um modo escuro que pode ser ativado pelo usuário.
*   **Técnica:** Utilizará variáveis CSS e uma classe no `body` para alternar entre os temas claro (`light-mode`) e escuro (`dark-mode`).
*   **Persistência:** A preferência do tema será salva no `localStorage` do navegador.
*   **Controle:** Um botão de alternância será adicionado à navegação para que o usuário possa trocar de tema facilmente.

## Estrutura do Projeto

*   **`src/pages`**: Contém todas as páginas do site, incluindo as rotas dinâmicas para poesias e livros.
*   **`src/layouts`**: Contém o layout principal.
*   **`src/components`**: Contém componentes reutilizáveis (Header, Footer, Nav, ThemeToggle).
*   **`src/styles`**: Contém a folha de estilo global (`global.css`).
*   **`src/data.json`**: Fonte de dados para o conteúdo.
*   **`blueprint.md`**: Este arquivo.
