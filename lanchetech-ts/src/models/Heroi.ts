type Genero = "masculino" | "feminino" | "outro";

export class Heroi {
  // Atributos (Características do herói)
  public nome: string;
  public raca: string;
  public idade: number;
  private genero: Genero;
  private poder: string;
  private universo: string;
  constructor(
    nome: string,
    raca: string,
    idade: number,
    genero: Genero,
    poder: string,
    universo: string,
  ) {
    this.nome = nome;
    this.raca = raca;
    this.idade = idade;
    this.genero = genero;
    this.poder = poder;
    this.universo = universo;
  }
  // Metodos (Ações do herói)
  //Metodos públicos podem ser acessados fora da classe, enquanto métodos privados só podem ser acessados dentro da classe.
  set novoGenero(novoGenero: Genero) {
    if (
      novoGenero === "masculino" ||
      novoGenero === "feminino" ||
      novoGenero === "outro"
    ) {
      this.genero = novoGenero;
    } else {
      console.log("Gênero inválido. Use 'masculino', 'feminino' ou 'outro'.");
    }
  }
  get obterGenero(): Genero {
    return this.genero;
  }
  atacar(): void {}
  defender(): void {}
  salvar(): void {}
}

const jhonsFih = new Heroi(
  "Jhons Fih",
  "Humano",
  30,
  "masculino",
  "Força",
  "Marvel",
);
jhonsFih.nome = "Joaozinho";
jhonsFih.novoGenero = "masculino"
console.log(jhonsFih.obterGenero)