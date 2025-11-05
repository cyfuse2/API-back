export interface Produto {
  id: number;
  nome: string;
  marca: string;
  modelo: string;
  descricao: string;
}

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
  create_time: Date;
}
