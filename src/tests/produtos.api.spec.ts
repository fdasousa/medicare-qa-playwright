import { test, expect } from '../fixtures/test.fixtures';
import { criarProdutoValido } from '../data/produto.factory';

test.describe('API /produtos - Gestão de produtos (caixa preta)', () => {
  test('deve listar produtos com sucesso (GET /produtos)', async ({ produtosApi }) => {
    const response = await produtosApi.listarProdutos();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.produtos)).toBeTruthy();
  });

test('deve registar produto válido como administrador e limpar massa de dados', async ({
    produtosApi,
    adminToken,
    produtoTeste,
  }) => {
    const createRes = await produtosApi.criarProduto(produtoTeste, adminToken);
    console.log('POST /produtos status:', createRes.status(), await createRes.json());
    expect(createRes.status()).toBe(201);

    const created = await createRes.json();
    expect(created._id).toBeTruthy();

    if (created._id) {
      await produtosApi.removerProduto(created._id, adminToken);
    }
  });

  test('deve rejeitar criação de produto sem token de autorização', async ({ produtosApi }) => {
    const response = await produtosApi.criarProduto(criarProdutoValido());
    expect(response.status()).toBe(401);
  });

  test('deve rejeitar preço negativo (partição inválida / valor limite)', async ({
    produtosApi,
    adminToken,
  }) => {
    const payloadInvalido = { ...criarProdutoValido(), preco: -1 };
    const response = await produtosApi.criarProduto(payloadInvalido, adminToken);
    expect(response.status()).toBe(400);
  });
});