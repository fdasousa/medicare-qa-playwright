import { createBdd } from 'playwright-bdd';
import { test, expect } from '../src/fixtures/test.fixtures';
import { ADMIN_FIXO, obterTokenAdminFixo } from './api/auth.api';

const { Given, When, Then } = createBdd(test);

Given('que estou autenticado como administrador', async ({ page, request }) => {
  await obterTokenAdminFixo(request);

  await page.goto('/login');
  await page.getByTestId('email').fill(ADMIN_FIXO.email);
  await page.getByTestId('senha').fill(ADMIN_FIXO.password);
  await page.getByTestId('entrar').click();
  await expect(page).toHaveURL(/\/admin\/home/);
});

When('registo um novo produto válido no frontend', async ({ produtosPage, produtoTeste }) => {
  await produtosPage.abrirCadastroProduto();
  await produtosPage.registarProduto(produtoTeste);
});

Then('o produto deve aparecer na listagem de produtos', async ({ produtosPage, produtoTeste }) => {
  await produtosPage.abrirListagemProdutos();
  await produtosPage.validarProdutoNaListagem(produtoTeste.nome);
});