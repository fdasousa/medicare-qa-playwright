import { test, expect } from '../fixtures/test.fixtures';
import { criarProdutoValido } from '../data/produto.factory';

test.describe('API /produtos - Gestão de produtos (caixa preta)', () => {
  test('deve listar produtos com sucesso (GET /produtos)', async ({ produtosApi }) => {
    const response = await produtosApi.listarProdutos();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.produtos)).toBeTruthy();
  });

  test('deve filtrar produtos pelo nome (GET /produtos?nome=)', async ({ produtosApi, produtoTeste }) => {
    const response = await produtosApi.listarProdutos({ nome: produtoTeste.nome });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.produtos).toEqual([]);
  });

  test('deve registar produto válido como administrador e limpar massa de dados', async ({
    produtosApi,
    adminToken,
    produtoTeste,
  }) => {
    const createRes = await produtosApi.criarProduto(produtoTeste, adminToken);
    expect(createRes.status()).toBe(201);

    const created = await createRes.json();
    expect(created._id).toBeTruthy();

    try {
      const getRes = await produtosApi.obterProduto(created._id);
      expect(getRes.status()).toBe(200);
      const produtoCriado = await getRes.json();
      expect(produtoCriado.nome).toBe(produtoTeste.nome);
    } finally {
      await produtosApi.removerProduto(created._id, adminToken);
    }
  });

  test('deve rejeitar criação de produto sem token de autorização', async ({ produtosApi }) => {
    const response = await produtosApi.criarProduto(criarProdutoValido());
    expect(response.status()).toBe(401);
    expect((await response.json()).message).toBe('Token de acesso ausente, inválido, expirado ou usuário do token não existe mais');
  });

  test('deve rejeitar preço negativo (partição inválida / valor limite)', async ({
    produtosApi,
    adminToken,
  }) => {
    const payloadInvalido = { ...criarProdutoValido(), preco: -1 };
    const response = await produtosApi.criarProduto(payloadInvalido, adminToken);
    expect(response.status()).toBe(400);
    expect((await response.json()).preco).toBe('preco deve ser um número positivo');
  });

  test('deve rejeitar produto sem nome', async ({ produtosApi, adminToken }) => {
    const payloadInvalido = { ...criarProdutoValido(), nome: '' };
    const response = await produtosApi.criarProduto(payloadInvalido, adminToken);
    expect(response.status()).toBe(400);
    expect((await response.json()).nome).toBe('nome não pode ficar em branco');
  });

  test('deve rejeitar nome duplicado', async ({ produtosApi, adminToken, produtoTeste }) => {
    const firstRes = await produtosApi.criarProduto(produtoTeste, adminToken);
    expect(firstRes.status()).toBe(201);
    const created = await firstRes.json();

    try {
      const duplicateRes = await produtosApi.criarProduto(produtoTeste, adminToken);
      expect(duplicateRes.status()).toBe(400);
      expect((await duplicateRes.json()).message).toBe('Já existe produto com esse nome');
    } finally {
      await produtosApi.removerProduto(created._id, adminToken);
    }
  });

  test('deve atualizar um produto existente', async ({ produtosApi, adminToken, produtoTeste }) => {
    const createRes = await produtosApi.criarProduto(produtoTeste, adminToken);
    expect(createRes.status()).toBe(201);
    const created = await createRes.json();

    try {
      const updatedPayload = {
        ...produtoTeste,
        nome: `${produtoTeste.nome} atualizado`,
        preco: 175,
      };
      const updateRes = await produtosApi.atualizarProduto(created._id, updatedPayload, adminToken);
      expect(updateRes.status()).toBe(200);

      const getRes = await produtosApi.obterProduto(created._id);
      expect(getRes.status()).toBe(200);
      const updated = await getRes.json();
      expect(updated.nome).toBe(updatedPayload.nome);
      expect(updated.preco).toBe(175);
    } finally {
      await produtosApi.removerProduto(created._id, adminToken);
    }
  });

  test('deve remover um produto existente', async ({ produtosApi, adminToken, produtoTeste }) => {
    const createRes = await produtosApi.criarProduto(produtoTeste, adminToken);
    expect(createRes.status()).toBe(201);
    const created = await createRes.json();

    const deleteRes = await produtosApi.removerProduto(created._id, adminToken);
    expect(deleteRes.status()).toBe(200);
    expect((await deleteRes.json()).message).toBe('Registro excluído com sucesso');

    const getRes = await produtosApi.obterProduto(created._id);
    expect(getRes.status()).toBe(400);
  });

  test('deve retornar produto inexistente', async ({ produtosApi }) => {
    const response = await produtosApi.obterProduto('id-inexistente');
    expect(response.status()).toBe(400);
  });
});