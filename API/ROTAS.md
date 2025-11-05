# API - Rotas Disponíveis

## Servidor
- **URL Base**: http://localhost:3000

## Rotas de Produtos

### Listar todos os produtos
- **GET** `/produtos`

### Buscar produto por ID
- **GET** `/produtos/:id`

### Criar novo produto
- **POST** `/produtos`
- **Body**:
```json
{
  "nome": "Nome do produto",
  "marca": "Marca",
  "modelo": "Modelo",
  "descricao": "Descrição do produto"
}
```

### Atualizar produto
- **PUT** `/produtos/:id`
- **Body**:
```json
{
  "nome": "Nome atualizado",
  "marca": "Marca atualizada",
  "modelo": "Modelo atualizado",
  "descricao": "Descrição atualizada"
}
```

### Deletar produto
- **DELETE** `/produtos/:id`

---

## Rotas de Usuários

### Listar todos os usuários
- **GET** `/usuarios`

### Buscar usuário por ID
- **GET** `/usuarios/:id`

### Criar novo usuário
- **POST** `/usuarios`
- **Body**:
```json
{
  "nome": "Nome do usuário",
  "email": "email@exemplo.com",
  "senha": "senha123"
}
```

### Atualizar usuário
- **PUT** `/usuarios/:id`
- **Body**:
```json
{
  "nome": "Nome atualizado",
  "email": "email@atualizado.com",
  "senha": "novasenha123"
}
```

### Deletar usuário
- **DELETE** `/usuarios/:id`

---

## Como testar

Você pode testar as rotas usando:
- **Thunder Client** (extensão do VS Code)
- **Postman**
- **Insomnia**
- **cURL** no terminal

### Exemplo de teste com cURL:
```bash
# Listar produtos
curl http://localhost:3000/produtos

# Criar produto
curl -X POST http://localhost:3000/produtos -H "Content-Type: application/json" -d "{\"nome\":\"Notebook\",\"marca\":\"Dell\",\"modelo\":\"Inspiron\",\"descricao\":\"Notebook Dell\"}"
```
