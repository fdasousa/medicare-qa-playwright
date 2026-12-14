import { randomUUID } from 'node:crypto';
import { createBdd } from 'playwright-bdd';
import { test, expect } from '../src/fixtures/test.fixtures';
import { criarProdutoValido } from '../src/data/produto.factory';
import { ADMIN_FIXO, obterTokenAdminFixo } from '../src/api/auth.api';

const { Given, When, Then } = createBdd(test);

Given('que estou na página de cadastro de produtos', async ({ page, request, produtosPage }) => {
  await obterTokenAdminFixo(request);

  await page.goto('/login');
  await page.getByTestId('email').fill(ADMIN_FIXO.email);
  await page.getByTestId('senha').fill(ADMIN_FIXO.password);
  await page.getByTestId('entrar').click();
  await expect(page).toHaveURL(/\/admin\/home/);

  await produtosPage.abrirCadastroProduto();
});

Given('que preencho todos os campos com dados válidos', async ({ produtosPage, produtoTeste }) => {
  await produtosPage.preencherFormulario(produtoTeste);
});

Given('preencho todos os campos com dados válidos', async ({ produtosPage, produtoTeste }) => {
  await produtosPage.preencherFormulario(produtoTeste);
});

Given('deixo o campo {string} vazio', async ({ produtosPage }, campo: string) => {
  if (campo === 'Nome') {
    await produtosPage.nomeInput.fill('');
  } else if (campo === 'Preço') {
    await produtosPage.precoInput.fill('');
  }
});

Given('introduzo {string} no campo {string}', async ({ produtosPage }, valor: string, campo: string) => {
  if (campo === 'Nome') {
    await produtosPage.nomeInput.fill(valor);
  } else if (campo === 'Preço') {
    await produtosPage.precoInput.fill(valor);
  }
});

Given('introduzo apenas espaços no campo {string}', async ({ produtosPage }, campo: string) => {
  if (campo === 'Nome') {
    await produtosPage.nomeInput.fill('     ');
  }
});

Given('introduzo um nome válido único no campo {string}', async ({ produtosPage }, campo: string) => {
  if (campo === 'Nome') {
    await produtosPage.nomeInput.fill(`Computador Portátil ${randomUUID().slice(0, 8)}`);
  }
});

Given('que existe um produto cadastrado com o nome {string}', async ({ request }, nomeProduto: string) => {
  const token = await obterTokenAdminFixo(request);

  const produto = criarProdutoValido();
  produto.nome = nomeProduto;

  await request.post('https://serverest.dev/produtos', {
    data: produto,
    headers: { Authorization: token },
  });
});

Given('introduzo o preço {string}', async ({ produtosPage }, valor: string) => {
  await produtosPage.precoInput.fill(valor);
});

When('clico no botão {string}', async ({ produtosPage }, botao: string) => {
  if (botao === 'Cadastrar') {
    await produtosPage.clicarCadastrar();
  }
});

When('tento introduzir {string} no campo {string}', async ({ produtosPage }, valor: string, campo: string) => {
  if (campo === 'Preço') {
    await produtosPage.precoInput.click();
    await produtosPage.precoInput.pressSequentially(valor);
  }
});

Then('o produto não deve ser cadastrado', async ({ page }) => {
  await expect(page).toHaveURL(/\/admin\/cadastrarprodutos/);
});

Then(
  'é apresentada uma mensagem de erro a informar que {string} é um campo obrigatório',
  async ({ page }, campo: string) => {
    await expect(page.getByRole('alert')).toContainText(campo);
  },
);

Then('o produto deve ser cadastrado com sucesso', async ({ page }) => {
  await expect(page).toHaveURL(/\/admin\/listarprodutos/);
});

Then('é apresentada a mensagem de erro {string}', async ({ page }, mensagem: string) => {
  await expect(page.getByText(mensagem, { exact: false })).toBeVisible();
});

Then(
  'é apresentada uma validação do browser com os valores {string} e {string}',
  async ({ produtosPage }, v1: string, v2: string) => {
    const msg = await produtosPage.obterValidationMessagePreco();
    expect(msg).toContain(v1);
    expect(msg).toContain(v2);
  },
);

Then('o campo {string} não permite a introdução de letras', async ({ produtosPage }, _campo: string) => {
  const valor = await produtosPage.obterValorPreco();
  expect(valor).not.toMatch(/[a-z]/i);
});

Then('o campo {string} não permite a introdução de caracteres especiais', async ({ produtosPage }, _campo: string) => {
  const valor = await produtosPage.obterValorPreco();
  expect(valor).not.toMatch(/[^0-9.,]/);
});

Then('o resultado deve corresponder a {string}', async ({ page }, resultado: string) => {
  if (resultado === 'Produto Cadastrado') {
    await expect(page).toHaveURL(/\/admin\/listarprodutos/);
  } else {
    await expect(page.getByText(resultado, { exact: false })).toBeVisible();
  }
});