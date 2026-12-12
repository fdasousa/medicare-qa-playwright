import { expect, Locator, Page } from '@playwright/test';
import { NovoProduto } from '../data/produto.factory';

export class ProdutosPage {
  private readonly nomeInput: Locator;
  private readonly precoInput: Locator;
  private readonly descricaoInput: Locator;
  private readonly quantidadeInput: Locator;
  private readonly submeterBtn: Locator;

  constructor(private readonly page: Page) {
    this.nomeInput = page.getByTestId('nome');
    this.precoInput = page.getByTestId('preco');
    this.descricaoInput = page.getByTestId('descricao');
    this.quantidadeInput = page.getByTestId('quantity');
    this.submeterBtn = page.getByTestId('cadastarProdutos');
  }

  async abrirCadastroProduto() {
    await this.page.goto('/admin/cadastrarprodutos');
  }

  async abrirListagemProdutos() {
    await this.page.goto('/admin/listarprodutos');
  }

  async registarProduto(produto: NovoProduto) {
    await this.nomeInput.fill(produto.nome);
    await this.precoInput.fill(String(produto.preco));
    await this.descricaoInput.fill(produto.descricao);
    await this.quantidadeInput.fill(String(produto.quantidade));
    await this.submeterBtn.click();
  }

  async validarProdutoNaListagem(nomeProduto: string) {
    await expect(this.page.getByRole('cell', { name: nomeProduto })).toBeVisible();
  }
}