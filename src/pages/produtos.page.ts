import { expect, Locator, Page } from '@playwright/test';
import { NovoProduto } from '../data/produto.factory';

export class ProdutosPage {
  readonly nomeInput: Locator;
  readonly precoInput: Locator;
  readonly descricaoInput: Locator;
  readonly quantidadeInput: Locator;
  readonly imagemInput: Locator;
  readonly submeterBtn: Locator;

  constructor(private readonly page: Page) {
    this.nomeInput = page.getByTestId('nome');
    this.precoInput = page.getByTestId('preco');
    this.descricaoInput = page.getByTestId('descricao');
    this.quantidadeInput = page.getByTestId('quantity');
    this.imagemInput = page.getByTestId('imagem');
    this.submeterBtn = page.getByTestId('cadastarProdutos');
  }

  async abrirCadastroProduto() {
    await this.page.goto('/admin/cadastrarprodutos');
  }

  async abrirListagemProdutos() {
    await this.page.goto('/admin/listarprodutos');
  }

  async preencherFormulario(produto: NovoProduto) {
    await this.nomeInput.fill(produto.nome);
    await this.precoInput.fill(String(produto.preco));
    await this.descricaoInput.fill(produto.descricao);
    await this.quantidadeInput.fill(String(produto.quantidade));
  }

  async registarProduto(produto: NovoProduto) {
    await this.preencherFormulario(produto);
    await this.submeterBtn.click();
  }

  async clicarCadastrar() {
    await this.submeterBtn.click();
  }

  async validarProdutoNaListagem(nomeProduto: string) {
    await expect(this.page.getByRole('cell', { name: nomeProduto })).toBeVisible();
  }

  async obterValidationMessagePreco(): Promise<string> {
    return this.precoInput.evaluate((el: HTMLInputElement) => el.validationMessage);
  }

  async obterValorPreco(): Promise<string> {
    return this.precoInput.inputValue();
  }
}