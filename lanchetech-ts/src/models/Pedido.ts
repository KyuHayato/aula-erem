import type { ItemPedidoEntrada, ItemPedidoDetalhe, StatusPedido } from '../types/Pedido.js';

// AULA 01 — MOMENTO 09: composição — Pedido possui uma lista de itens.
export class Pedido {
  private id: number;
  private cliente: string;
  private itens: ItemPedidoDetalhe[];
  private status: StatusPedido;

  constructor(id: number, cliente: string, itens: ItemPedidoDetalhe[], status: StatusPedido = 'PENDENTE') {
    this.id = id;
    this.cliente = cliente;
    this.itens = itens;
    this.status = status;
  }

  public getId(): number { return this.id; }
  public getCliente(): string { return this.cliente; }
  public getItens(): ItemPedidoDetalhe[] { return this.itens; }
  public getStatus(): StatusPedido { return this.status; }
  public alterarStatus(status: StatusPedido): void { this.status = status; }

  public static validarEntrada(cliente: string, itens: ItemPedidoEntrada[]): void {
    if (!cliente || cliente.trim().length < 2) throw new Error('Informe o nome do cliente.');
    if (!Array.isArray(itens) || itens.length === 0) throw new Error('O pedido precisa ter pelo menos um item.');
    for (const item of itens) {
      if (!Number.isInteger(item.idProduto) || item.idProduto <= 0) throw new Error('ID de produto inválido.');
      if (!Number.isInteger(item.quantidade) || item.quantidade <= 0) throw new Error('A quantidade deve ser um inteiro maior que zero.');
    }
  }
}
