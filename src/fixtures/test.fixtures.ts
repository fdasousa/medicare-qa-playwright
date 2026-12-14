import { test as base } from 'playwright-bdd';
import { ProdutosApi } from '../api/produtos.api';
import { obterTokenAdminFixo } from '../api/auth.api';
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
    const token = await obterTokenAdminFixo(request);
    await use(token);
  },

  produtoTeste: async ({}, use) => {
    await use(criarProdutoValido());
  },
});

export { expect } from '@playwright/test';