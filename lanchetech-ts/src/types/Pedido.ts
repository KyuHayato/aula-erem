export interface ItemPedidoEntrada {
  idProduto: number;
  quantidade: number;
}

export interface PedidoEntrada {
  cliente: string;
  itens: ItemPedidoEntrada[];
}

export interface ItemPedidoDetalhe {
  idProduto: number;
  nomeProduto: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export type StatusPedido = 
"PENDENTE" | "APROVADO" | "CANCELADO";

export interface PedidoResumo {
  id: number;
  cliente: string;
  itens: ItemPedidoDetalhe[];
  subtotal: number;
  desconto: number;
  taxaEmbalagem: number;
  total: number;
  status: StatusPedido;
}
