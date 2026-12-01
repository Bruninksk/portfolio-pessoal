# Portfólio — Bruno Barbosa Sagradin

Projeto inicial de portfólio pessoal desenvolvido com React + Vite.

## Requisitos
- Node.js instalado
- npm (instalado junto com o Node.js)

## Como executar

1. Extraia a pasta do projeto.
2. Abra a pasta `portfolio-bruno` no VS Code.
3. Abra o terminal integrado do VS Code.
4. Instale as dependências:

```bash
npm install
```

5. Inicie o servidor:

```bash
npm run dev
```

6. Abra no navegador o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Estrutura

```text
src/
  components/   Componentes reutilizáveis
  data/         Dados das habilidades
  pages/        Páginas do React Router
  App.jsx       Rotas e estrutura geral
  main.jsx      Ponto de entrada
  styles.css    Estilos do projeto
```

## O que já foi aplicado

- Componentes reutilizáveis (`SectionTitle` e `SkillCard`)
- Props para compartilhar dados entre componentes
- `useState` para abrir/fechar informações e menu mobile
- React Router com páginas Início, Projetos e Contato
- CSS responsivo

## Antes de entregar

- Confira se todos os cursos e datas estão corretos.
- Substitua o bloco com as iniciais `BS.` por uma foto sua, se desejar.
- Adicione e-mail e GitHub reais na página de contato.
- Troque os projetos de exemplo por trabalhos que você realmente desenvolveu.
- Leia os arquivos e entenda o que cada parte faz; personalize o código com o que foi estudado em aula.
- Teste com `npm run build` antes de publicar.
