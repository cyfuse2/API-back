import produtoModels from '../models/produtoModels'
import { Request, Response } from 'express'

interface produto {
  id: number;
  nome: string;
  marca: string;
  modelo: string;
  descricao: string;
}

const getProdutosAll = async (req: Request, res: Response) => {
  const listaProdutos = await produtoModels.getProdutosAll()
  return res.status(200).json(listaProdutos)
}

const getProdutoById = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const produto = await produtoModels.getProdutoById(id)
  return res.status(200).json(produto)
}

const newProduto = async (req: Request, res: Response) => {
 try{
    if(!req.body || Object.keys(req.body).length === 0){
      return res.status(400).json({ message: 'Dados inválidos' })
    }
    const result = await produtoModels.newProduto(req.body)
    return res.status(201).json(result)
 }
 catch(error){
  console.log(error)
 }
}

const editarProduto = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  if(!id){
    return res.status(400).json({ message: 'ID o ID é necessário' })
  }
  if(!req.body || Object.keys(req.body).length === 0){
    return res.status(400).json({ message: 'Dados inválidos' })
  }
  const result = await produtoModels.editarProduto(id, req.body)
  return res.status(200).json(result)
}

const removerProduto = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  if(!id){
    return res.status(400).json({ message: 'O ID é necessário' })
  }
  const result = await produtoModels.removerProduto(id)
  return res.status(200).json(result)
}

export default{
  getProdutosAll,
  getProdutoById,
  newProduto,
  editarProduto,
  removerProduto
}