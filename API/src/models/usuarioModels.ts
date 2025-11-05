import { connectionModels } from './connectionModels'

interface usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

const getUsuariosAll = async () => {
  const [listaUsuarios] = await connectionModels.execute('SELECT * FROM usuario')
  return listaUsuarios
}

const getUsuarioById = async (id: number) => {
  const [usuario] = await connectionModels.execute('SELECT * FROM usuario WHERE id = ?', [id])
  return usuario
}

const newUsuario = async (body: usuario) => {
  const { nome, email, senha } = body
  const query = 'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)'
  const [result] = await connectionModels.execute(query, [nome, email, senha])
  return result
}

const editarUsuario = async (id: number, body: usuario) => {
  const { nome, email, senha } = body
  const query = 'UPDATE usuario SET nome = ?, email = ?, senha = ? WHERE id = ?'
  const [editarUsuario] = await connectionModels.execute(query, [nome, email, senha, id])
  return editarUsuario
}

const removerUsuario = async (id: number) => {
  const query = 'DELETE FROM usuario WHERE id = ?'
  const [removerUsuario] = await connectionModels.execute(query, [id])
  return removerUsuario
}

export default{
  getUsuariosAll,
  getUsuarioById,
  newUsuario,
  editarUsuario,
  removerUsuario
}
