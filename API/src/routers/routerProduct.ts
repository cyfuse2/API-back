import { Router } from 'express'
import produtoController from '../controller/produtoController'

const routerProduct = Router()

// GET - Listar todos os produtos
routerProduct.get('/', produtoController.getProdutosAll)

// GET - Buscar produto por ID
routerProduct.get('/:id', produtoController.getProdutoById)

// POST - Criar novo produto
routerProduct.post('/', produtoController.newProduto)

// PUT - Editar produto
routerProduct.put('/:id', produtoController.editarProduto)

// DELETE - Remover produto
routerProduct.delete('/:id', produtoController.removerProduto)

export default routerProduct
