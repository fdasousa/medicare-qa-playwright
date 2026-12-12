import { randomUUID } from 'node:crypto';
import { test as base } from 'playwright-bdd';
import { ProdutosApi } from '../api/produtos.api';
import { criarUtilizadorEObterToken } from '../api/auth.api';
import { ProdutosPage } from '../pages/produtos.page';
import { criarProdutoValido, NovoProduto } from '../data/produto.factory';

type Fixtures = {
  produtosApi: ProdutosApi;
  produtosPage: ProdutosPage;
  adminToken: string;
  produtoTeste: NovoProduto;
};

export const test = base.extend<Fixtures>({
  produtosApi: async ({ request }, use) => {
    await use(new ProdutosApi(request));
  },

  produtosPage: async ({ page }, use) => {
    await use(new ProdutosPage(page));
  },

  adminToken: async ({ request }, use) => {
    const id = randomUUID();
    const token = await criarUtilizadorEObterToken(request, {
      nome: `Admin QA ${id.slice(0, 8)}`,
      email: `admin.${id}@example.com`,
      password: 'Password123!',
      administrador: 'true',
    });
    await use(token);
  },

  produtoTeste: async ({}, use) => {
    await use(criarProdutoValido());
  },
});

export { expect } from '@playwright/test';

/* Comentado para debugar o teste de login

import { test as base } from 'playwright-bdd';
import { ProdutosApi } from '../api/produtos.api';
import { criarUtilizadorEObterToken } from '../api/auth.api';
import { ProdutosPage } from '../pages/produtos.page';
import { criarProdutoValido, NovoProduto } from '../data/produto.factory';

type Fixtures = {
  produtosApi: ProdutosApi;
  produtosPage: ProdutosPage;
  adminToken: string;
  produtoTeste: NovoProduto;
};

export const test = base.extend<Fixtures>({
  produtosApi: async ({ request }, use) => {
    await use(new ProdutosApi(request));
  },

  produtosPage: async ({ page }, use) => {
    await use(new ProdutosPage(page));
  },

  adminToken: async ({ request }, use) => {
    const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const token = await criarUtilizadorEObterToken(request, {
      nome: `Admin QA ${id}`,
      email: `admin.${id}@qa.local`,
      password: 'Password123!',
      administrador: 'true',
    });
    await use(token);
  },

  produtoTeste: async ({}, use) => {
    await use(criarProdutoValido());
  },
});

export { expect } from '@playwright/test';

*/