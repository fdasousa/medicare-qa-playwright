
import { APIRequestContext, expect } from '@playwright/test';

export interface CredenciaisAdmin {
  nome: string;
  email: string;
  password: string;
  administrador: 'true' | 'false';
}

export const ADMIN_FIXO: CredenciaisAdmin = {
  nome: 'Medicare QA Admin',
  email: 'medicare.qa.admin@example.com',
  password: 'Password123!',
  administrador: 'true',
};

export async function obterTokenAdminFixo(
  request: APIRequestContext,
): Promise<string> {
  const createRes = await request.post('https://serverest.dev/usuarios', {
    data: {
      nome: ADMIN_FIXO.nome,
      email: ADMIN_FIXO.email,
      password: ADMIN_FIXO.password,
      administrador: ADMIN_FIXO.administrador,
    },
  });

  expect([201, 400]).toContain(createRes.status());

  const loginRes = await request.post('https://serverest.dev/login', {
    data: {
      email: ADMIN_FIXO.email,
      password: ADMIN_FIXO.password,
    },
  });

  expect(loginRes.status()).toBe(200);

  const body = await loginRes.json();
  return body.authorization as string;
}

export async function criarUtilizadorEObterToken(
  request: APIRequestContext,
  user: CredenciaisAdmin,
): Promise<string> {
  const createRes = await request.post('https://serverest.dev/usuarios', {
    data: {
      nome: user.nome,
      email: user.email,
      password: user.password,
      administrador: user.administrador,
    },
  });

  expect(createRes.status()).toBe(201);

  const loginRes = await request.post('https://serverest.dev/login', {
    data: {
      email: user.email,
      password: user.password,
    },
  });

  expect(loginRes.status()).toBe(200);

  const body = await loginRes.json();
  return body.authorization as string;
}