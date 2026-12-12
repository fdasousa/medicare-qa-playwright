export interface NovoProduto {
  nome: string;
  preco: number;
  descricao: string;
  quantidade: number;
}

export function criarProdutoValido(prefixo = 'QA'): NovoProduto {
  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  return {
    nome: `${prefixo} Produto ${sufixo}`,
    preco: 150,
    descricao: 'Produto criado em teste automatizado',
    quantidade: 10,
  };
}