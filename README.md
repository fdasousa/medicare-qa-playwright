# Medicare QA Playwright

Projeto de automacao de testes para o frontend e a API da ServeRest, utilizando Playwright, Playwright BDD e TypeScript.

## Objetivo

Validar os fluxos de produtos e autenticacao da aplicacao:

- Cadastro e listagem de produtos
- Validacao dos campos do formulario
- Upload de imagens
- Operacoes CRUD da API de produtos
- Login, token Bearer e autorizacao

## Tecnologias

- Node.js
- TypeScript
- Playwright
- Playwright BDD
- ServeRest como ambiente de testes

## Estrutura

```text
features/produtos/       Cenarios de comportamento em Gherkin
steps/                   Implementacao dos steps BDD de produtos
src/api/                 Clientes e configuracao das chamadas HTTP
src/data/                Fabricas dos dados de teste
src/fixtures/            Fixtures e injeccao de dependencias
src/pages/               Page Object do cadastro de produtos
src/tests/               Testes diretos da API
src/produtos-admin.steps.ts
                         Steps de autenticacao e fluxo administrativo
playwright.config.ts     Configuracao dos projetos UI e API
```

## Solucoes escolhidas

### Playwright BDD

Os cenarios de interface usam Gherkin para aproximar os testes da linguagem de negocio. O Playwright BDD gera testes Playwright a partir dos ficheiros `.feature`.

As features ficam em `features/produtos/**/*.feature`. Os steps correspondentes ficam em `steps/**/*.ts` e `src/**/*.steps.ts`.

### Page Object Model

A interacao com o formulario de produtos esta centralizada em `src/pages/produtos.page.ts`. Os cenarios nao acessam diretamente detalhes excessivos da implementacao da pagina.

### Fixtures

`src/fixtures/test.fixtures.ts` disponibiliza:

- `produtosApi`: wrapper das chamadas HTTP
- `produtosPage`: instancia da Page Object
- `adminToken`: token administrativo reutilizavel
- `produtoTeste`: dados validos de produto

### Dados dinamicos

A fabrica `src/data/produto.factory.ts` cria nomes com timestamp e valor aleatorio. Assim, os testes evitam conflitos causados por nomes repetidos e reduzem a dependencia de dados existentes.

### Conta administrativa fixa

`src/api/auth.api.ts` cria ou reutiliza uma conta administrativa fixa para os testes. Antes das operacoes protegidas, o helper obtem o token Bearer atualizado.

### Limpeza de dados

Os testes que criam produtos tentam remover os dados no final do cenarios. Esta pratica evita acumular massa de dados no ambiente compartilhado da ServeRest.

### Separacao UI/API

O projeto possui dois projetos Playwright:

- `ui`: executa cenarios BDD no frontend
- `api`: executa testes REST em `src/tests`

### Validacoes implementadas

- Campos obrigatorios e limites de preco
- Nome unico e nome preenchido apenas com espacos
- Precos positivos, negativos, zero e decimais
- Upload de PNG e JPG
- Rejeicao de ausencia de imagem e formato nao permitido
- Login valido e credenciais invalidas
- Token ausente, invalido e valido
- Operacoes CRUD da API de produtos

## Instalacao

Requisitos:

- Node.js 18 ou superior
- npm

Instale as dependencias:

```bash
npm install
```

## Execucao dos testes

Gerar os testes BDD e executar toda a suite:

```bash
npm test
```

Executar somente os testes UI:

```bash
npm run test:ui
```

Executar somente os testes da API:

```bash
npm run test:api
```

Gerar somente os testes BDD:

```bash
npm run bdd:gen
```

Executar a verificacao TypeScript:

```bash
npm run typecheck
```

Executar testes por tag ou nome:

```bash
npx playwright test --project=ui --grep "Validação dos campos"
npx playwright test --project=api --grep "API /login"
```

## Relatorios

O Playwright gera:

- Relatorio HTML em `playwright-report/`
- Evidencias e rastos em `test-results/`
- Testes BDD gerados em `.features-gen/`

O diretorio `.features-gen/` e artefatos de execucao nao devem ser commitados.
