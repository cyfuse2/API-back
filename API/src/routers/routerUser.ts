import { Router } from 'express'
import usuarioController from '../controller/usuarioController'

const routerUser = Router()

// GET - Listar todos os usuários
routerUser.get('/', usuarioController.getUsuariosAll)

// GET - Buscar usuário por ID
routerUser.get('/:id', usuarioController.getUsuarioById)

// POST - Criar novo usuário
routerUser.post('/', usuarioController.newUsuario)

// PUT - Editar usuário
routerUser.put('/:id', usuarioController.editarUsuario)

// DELETE - Remover usuário
routerUser.delete('/:id', usuarioController.removerUsuario)

export default routerUser
