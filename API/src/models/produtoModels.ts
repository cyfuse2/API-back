import { connectionModels } from './connectionModels'

interface produto {
  id: number;
  nome: string;
  marca: string;
  modelo: string;
  descricao: string;
}

const getProdutosAll = async () => {
  const [listaProdutos] = await connectionModels.execute('SELECT * FROM produto')
  return listaProdutos
}

const getProdutoById = async (id: number) => {
  const [produto] = await connectionModels.execute('SELECT * FROM produto WHERE id = ?', [id])
  return produto
}

const newProduto = async (body: produto) => {
  const { nome, marca, modelo, descricao } = body
  const query = 'INSERT INTO produto (nome, marca, modelo, descricao) VALUES (?, ?, ?, ?)'
  const [result] = await connectionModels.execute(query, [nome, marca, modelo, descricao])
  return result
}

const editarProduto = async (id: number, body: produto) => {
  const { nome, marca, modelo, descricao } = body
  const query = 'UPDATE produto SET nome = ?, marca = ?, modelo = ?, descricao = ? WHERE id = ?'
  const [editarProduto] = await connectionModels.execute(query, [nome, marca, modelo, descricao, id])
  return editarProduto
}

const removerProduto = async (id: number) => {
  const query = 'DELETE FROM produto WHERE id = ?'
  const [removerProduto] = await connectionModels.execute(query, [id])
  return removerProduto
}

export default{
  getProdutosAll,
  getProdutoById,
  newProduto,
  editarProduto,
  removerProduto
}