export interface ProdutoDTO {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
  ativo: boolean;
}
export type FiltroProduto = 
"todos" | "disponiveis" | "indisponiveis";
