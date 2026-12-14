import { APIRequestContext } from '@playwright/test';
import { NovoProduto } from '../data/produto.factory';

export class ProdutosApi {
  constructor(private readonly request: APIRequestContext) {}

  listarProdutos(params?: Record<string, string | number>) {
    return this.request.get('/produtos', { params });
  }

  obterProduto(id: string) {
    return this.request.get(`/produtos/${id}`);
  }

  criarProduto(produto: NovoProduto, token?: string) {
    return this.request.post('/produtos', {
      data: produto,
      headers: token ? { Authorization: token } : {},
    });
  }

  atualizarProduto(id: string, produto: NovoProduto, token: string) {
    return this.request.put(`/produtos/${id}`, {
      data: produto,
      headers: { Authorization: token },
    });
  }

  removerProduto(id: string, token: string) {
    return this.request.delete(`/produtos/${id}`, {
      headers: { Authorization: token },
    });
  }
}