import { test, expect } from '../fixtures/test.fixtures';
import { ADMIN_FIXO, obterTokenAdminFixo } from '../api/auth.api';

test.describe('API /login - Autenticação e token', () => {
  test('deve autenticar utilizador válido e retornar token Bearer', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        email: ADMIN_FIXO.email,
        password: ADMIN_FIXO.password,
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBe('Login realizado com sucesso');
    expect(body.authorization).toMatch(/^Bearer\s.+/);
  });

  test('deve rejeitar senha inválida', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        email: ADMIN_FIXO.email,
        password: 'senha-invalida',
      },
    });

    expect(response.status()).toBe(401);
    expect((await response.json()).message).toBe('Email e/ou senha inválidos');
  });

  test('deve rejeitar utilizador inexistente', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        email: 'utilizador-inexistente@example.com',
        password: 'Password123!',
      },
    });

    expect(response.status()).toBe(401);
    expect((await response.json()).message).toBe('Email e/ou senha inválidos');
  });

  test('deve rejeitar login sem email', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        password: ADMIN_FIXO.password,
      },
    });

    expect(response.status()).toBe(400);
  });

  test('deve rejeitar login sem senha', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        email: ADMIN_FIXO.email,
      },
    });

    expect(response.status()).toBe(400);
  });

  test('deve aceitar o token gerado em uma operação autorizada', async ({
    request,
    produtosApi,
    produtoTeste,
  }) => {
    const token = await obterTokenAdminFixo(request);
    const response = await produtosApi.criarProduto(produtoTeste, token);

    expect(response.status()).toBe(201);
    expect(token).toMatch(/^Bearer\s.+/);

    const created = await response.json();
    await produtosApi.removerProduto(created._id, token);
  });

  test('deve rejeitar token inválido em operação protegida', async ({ request }) => {
    const response = await request.post('/produtos', {
      data: {
        nome: `Produto token invalido ${Date.now()}`,
        preco: 100,
        descricao: 'Produto usado no teste de autenticacao',
        quantidade: 1,
      },
      headers: {
        Authorization: 'Bearer token-invalido',
      },
    });

    expect(response.status()).toBe(401);
  });

  test('deve rejeitar produto protegido sem token', async ({ request }) => {
    const response = await request.post('/produtos', {
      data: {
        nome: `Produto sem token ${Date.now()}`,
        preco: 100,
        descricao: 'Produto usado no teste de autenticacao',
        quantidade: 1,
      },
    });

    expect(response.status()).toBe(401);
  });
});
