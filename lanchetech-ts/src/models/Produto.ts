import type { ProdutoDTO } from "../types/Produto.ts";

export class Produto {
  // MOMENTO 06: encapsulamento — os atributos são acessados pela própria classe.
  private id: number;
  private nome: string;
  private preco: number;
  private estoque: number;
  private ativo: boolean;

  // MOMENTO 07: construtor inicializa o estado do objeto.
  constructor(dados: ProdutoDTO) {
    this.id = dados.id;
    this.nome = dados.nome;
    this.preco = Number(dados.preco);
    this.estoque = dados.estoque;
    this.ativo = Boolean(dados.ativo);
  }

  // MOMENTO 08: métodos públicos controlam como os dados são consultados/alterados.
  public getId(): number {
    return this.id;
  }
  public getNome(): string {
    return this.nome;
  }
  public getPreco(): number {
    return this.preco;
  }
  public getEstoque(): number {
    return this.estoque;
  }
  public estaAtivo(): boolean {
    return this.ativo;
  }

  public atualizar(dados: {
    nome?: string;
    preco?: number;
    estoque?: number;
    ativo?: boolean;
  }): void {
    if (dados.nome !== undefined) this.nome = dados.nome;
    if (dados.preco !== undefined) this.preco = dados.preco;
    if (dados.estoque !== undefined) this.estoque = dados.estoque;
    if (dados.ativo !== undefined) this.ativo = Boolean(dados.ativo);
  }

  public possuiEstoque(quantidade: number): boolean {
    return this.ativo && quantidade > 0 && this.estoque >= quantidade;
  }

  public baixarEstoque(quantidade: number): void {
    if (!this.possuiEstoque(quantidade))
      throw new Error("Estoque insuficiente ou quantidade inválida.");
    this.estoque -= quantidade;
  }

  public paraJSON(): ProdutoDTO {
    return {
      id: this.id,
      nome: this.nome,
      preco: this.preco,
      estoque: this.estoque,
      ativo: this.ativo,
    };
  }
} 

