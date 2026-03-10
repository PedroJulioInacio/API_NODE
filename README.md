# Orders API

API REST desenvolvida em **Node.js** para gerenciamento de pedidos (orders), utilizando **Express** e **MongoDB com Mongoose**.

Este projeto foi desenvolvido como parte de um **teste técnico para a vaga de Analista de Sistemas Jr.**, simulando um cenário real de criação de uma API para cadastro, consulta, atualização e remoção de pedidos.

---

# Tecnologias utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* Dotenv

---

# Estrutura do projeto

```
API-NODE
│
├── controllers
│   └── orderController.js
│
├── models
│   └── Order.js
│
├── routes
│   └── orderRoutes.js
│
├── database.js
├── server.js
├── package.json
└── .env
```

---

# Instalação do projeto

Clone o repositório:

```
git clone https://github.com/SEU-USUARIO/orders-api.git
```

Entre na pasta do projeto:

```
cd orders-api
```

Instale as dependências:

```
npm install
```

---

# Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto com a seguinte variável:

```
MONGO_URL=sua_string_de_conexao_mongodb
PORT=3000
```

Exemplo usando MongoDB Atlas:

```
MONGO_URL=mongodb+srv://usuario:senha@cluster.mongodb.net/ordersdb
```

---

# Rodando o projeto

Execute o servidor com:

```
node server.js
```

Se a conexão estiver correta aparecerá:

```
MongoDB conectado
Servidor rodando na porta 3000
```

---

# Endpoints da API

## Criar pedido

POST

```
/order
```

Body de exemplo:

```
{
  "client": "João",
  "product": "Notebook",
  "value": 3500
}
```

---

## Listar pedidos

GET

```
/order/list
```

---

## Buscar pedido por ID

GET

```
/order/:id
```

---

## Atualizar pedido

PUT

```
/order/:id
```

---

## Deletar pedido

DELETE

```
/order/:id
```

---

# Exemplo de resposta

```
{
  "_id": "65f123456789",
  "client": "João",
  "product": "Notebook",
  "value": 3500
}
```

---
