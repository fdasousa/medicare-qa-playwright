import { createBdd } from 'playwright-bdd';
import { test } from '../src/fixtures/test.fixtures';

const { Given, Then } = createBdd(test);

Given('seleciono uma imagem PNG válida', async ({ produtosPage }) => {
  const png = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/9B7WAAAAAElFTkSuQmCC',
    'base64',
  );

  await produtosPage.imagemInput.setInputFiles({
    name: 'produto.png',
    mimeType: 'image/png',
    buffer: png,
  });
});

Given('seleciono uma imagem JPG válida', async ({ produtosPage }) => {
  const jpg = Buffer.from(
    '/9j/4AAQSkZJRgABAQAAAQABAAD/4QC2RXhpZgAATU0AKgAAAAgA',
    'base64',
  );

  await produtosPage.imagemInput.setInputFiles({
    name: 'produto.jpg',
    mimeType: 'image/jpeg',
    buffer: jpg,
  });
});

Given('não seleciono nenhuma imagem', async ({ produtosPage }) => {
  await produtosPage.imagemInput.setInputFiles([]);
});

Given('seleciono um ficheiro com formato não permitido', async ({ produtosPage }) => {
  await produtosPage.imagemInput.setInputFiles({
    name: 'produto.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('ficheiro não permitido'),
  });
});

Then('a imagem selecionada deve ser {string}', async ({ produtosPage }, nomeImagem: string) => {
  await produtosPage.imagemInput.evaluate((input: HTMLInputElement, nome: string) => {
    if (!input.files?.length) {
      throw new Error('Nenhuma imagem foi selecionada');
    }

    if (input.files[0].name !== nome) {
      throw new Error(`Imagem esperada: ${nome}. Imagem selecionada: ${input.files[0].name}`);
    }
  }, nomeImagem);
});
