import usuarioModels from '../models/usuarioModels'
import { Request, Response } from 'express'

interface usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

const getUsuariosAll = async (req: Request, res: Response) => {
  const listaUsuarios = await usuarioModels.getUsuariosAll()
  return res.status(200).json(listaUsuarios)
}

const getUsuarioById = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const usuario = await usuarioModels.getUsuarioById(id)
  return res.status(200).json(usuario)
}

const newUsuario = async (req: Request, res: Response) => {
 try{
    if(!req.body || Object.keys(req.body).length === 0){
      return res.status(400).json({ message: 'Dados inválidos' })
    }
    const result = await usuarioModels.newUsuario(req.body)
    return res.status(201).json(result)
 }
 catch(error){
  console.log(error)
 }
}

const editarUsuario = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  if(!id){
    return res.status(400).json({ message: 'O ID é necessário' })
  }
  if(!req.body || Object.keys(req.body).length === 0){
    return res.status(400).json({ message: 'Dados inválidos' })
  }
  const result = await usuarioModels.editarUsuario(id, req.body)
  return res.status(200).json(result)
}

const removerUsuario = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  if(!id){
    return res.status(400).json({ message: 'O ID é necessário' })
  }
  const result = await usuarioModels.removerUsuario(id)
  return res.status(200).json(result)
}

export default{
  getUsuariosAll,
  getUsuarioById,
  newUsuario,
  editarUsuario,
  removerUsuario
}
