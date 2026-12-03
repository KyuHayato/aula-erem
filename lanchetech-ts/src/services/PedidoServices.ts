
// AULA 01 — MOMENTO 10: funções de cálculo estudadas no JS são preservadas e tipadas.
export function calcularSubtotalItem(
  preco: number,
  quantidade: number,
): number {
  return preco * quantidade;
}
export function calcularDesconto(subtotal: number): number {
  if (subtotal >= 100) return subtotal * 0.1;
  if (subtotal >= 50) return subtotal * 0.05;
  return 0;
}
export function calcularTotalFinal(
  subtotal: number,
  taxaEmbalagem: number,
): number {
  return subtotal - calcularDesconto(subtotal) + taxaEmbalagem;
}
export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}
