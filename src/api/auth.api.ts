
import { APIRequestContext, expect } from '@playwright/test';

export interface CredenciaisAdmin {
  nome: string;
  email: string;
  password: string;
  administrador: 'true' | 'false';
}

export async function criarUtilizadorEObterToken(
  request: APIRequestContext,
  user: CredenciaisAdmin,
): Promise<string> {
  const createRes = await request.post('/usuarios', {
    data: {
      nome: user.nome,
      email: user.email,
      password: user.password,
      administrador: user.administrador,
    },
  });

  expect(createRes.status()).toBe(201);

  const loginRes = await request.post('/login', {
    data: {
      email: user.email,
      password: user.password,
    },
  });

  expect(loginRes.status()).toBe(200);

  const body = await loginRes.json();
  return body.authorization as string;
}