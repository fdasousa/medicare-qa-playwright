import { createBdd } from 'playwright-bdd';
import { test, expect } from '../src/fixtures/test.fixtures';

const { Given, When, Then } = createBdd(test);

Given('que estou autenticado como administrador', async ({ page, request }) => {
  const id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const email = `admin.${id}@qa.local`;
  const password = 'Password123!';

  await request.post('https://serverest.dev/usuarios', {
    data: {
      nome: `Admin E2E ${id}`,
      email,
      password,
      administrador: 'true',
    },
  });

  await page.goto('/login');
  await page.getByTestId('email').fill(email);
  await page.getByTestId('senha').fill(password);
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