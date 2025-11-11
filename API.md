# 📡 Documentação da API - CobZap

## Base URL

```
http://localhost:3001/api
```

## Autenticação

Todas as rotas (exceto `/auth/login` e `/auth/register`) requerem autenticação via Bearer Token.

```
Authorization: Bearer <seu-token-jwt>
```

## Endpoints

### 🔐 Autenticação

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "usuario@exemplo.com",
  "password": "senha123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "usuario@exemplo.com",
    "name": "João Silva",
    "role": "user"
  }
}
```

#### Registro
```http
POST /auth/register
Content-Type: application/json

{
  "email": "novo@exemplo.com",
  "password": "senha123",
  "name": "Novo Usuário"
}
```

### 👥 Usuários

#### Listar Usuários (Admin)
```http
GET /users
Authorization: Bearer <token>
```

#### Buscar Usuário
```http
GET /users/:id
Authorization: Bearer <token>
```

#### Criar Usuário (Admin)
```http
POST /users
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "usuario@exemplo.com",
  "password": "senha123",
  "name": "Nome Usuário",
  "role": "user"
}
```

#### Atualizar Usuário (Admin)
```http
PATCH /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Novo Nome",
  "isActive": true
}
```

#### Deletar Usuário (Admin)
```http
DELETE /users/:id
Authorization: Bearer <token>
```

### 📱 WhatsApp

#### Listar Instâncias
```http
GET /whatsapp
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "WhatsApp Principal",
    "phoneNumber": "5511999999999",
    "status": "connected",
    "sendInterval": 10000,
    "isActive": true,
    "userId": "uuid",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Criar Instância
```http
POST /whatsapp
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "WhatsApp Principal",
  "phoneNumber": "5511999999999",
  "sendInterval": 10000,
  "userId": "uuid" // Opcional, apenas admin
}
```

#### Conectar Instância
```http
POST /whatsapp/:id/connect
Authorization: Bearer <token>
```

#### Desconectar Instância
```http
POST /whatsapp/:id/disconnect
Authorization: Bearer <token>
```

#### Obter QR Code
```http
GET /whatsapp/:id/qrcode
Authorization: Bearer <token>
```

**Response:**
```json
{
  "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

#### Atualizar Instância
```http
PATCH /whatsapp/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Novo Nome",
  "sendInterval": 15000,
  "isActive": true
}
```

#### Deletar Instância
```http
DELETE /whatsapp/:id
Authorization: Bearer <token>
```

### 💬 Templates de Mensagens

#### Listar Templates
```http
GET /messages
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Lembrete 5 dias antes",
    "message": "Olá {nome}, sua nota {nota} vence em {dias} dias.",
    "daysAfterDue": -5,
    "minDays": null,
    "maxDays": null,
    "useImage": true,
    "imagePath": "/uploads/image.jpg",
    "isActive": true,
    "userId": "uuid"
  }
]
```

#### Criar Template
```http
POST /messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Cobrança Moderada",
  "message": "Olá {nome}, seu boleto {nota} está vencido há {dias} dias.",
  "minDays": 6,
  "maxDays": 9,
  "useImage": true
}
```

#### Atualizar Template
```http
PATCH /messages/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Novo Nome",
  "message": "Nova mensagem..."
}
```

#### Deletar Template
```http
DELETE /messages/:id
Authorization: Bearer <token>
```

### 📊 Campanhas

#### Listar Campanhas
```http
GET /campaigns
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Campanha Janeiro 2024",
    "status": "running",
    "sendInterval": 10000,
    "rotateMessages": true,
    "rotateEvery": 10,
    "totalSent": 150,
    "totalErrors": 5,
    "whatsappInstanceId": "uuid",
    "userId": "uuid",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Criar Campanha
```http
POST /campaigns
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Campanha Janeiro 2024",
  "description": "Cobrança mensal",
  "whatsappInstanceId": "uuid",
  "sendInterval": 10000,
  "rotateMessages": true,
  "rotateEvery": 10
}
```

#### Iniciar Campanha
```http
POST /campaigns/:id/start
Authorization: Bearer <token>
```

#### Pausar Campanha
```http
POST /campaigns/:id/pause
Authorization: Bearer <token>
```

#### Deletar Campanha
```http
DELETE /campaigns/:id
Authorization: Bearer <token>
```

### 📤 Upload

#### Upload de Imagem
```http
POST /uploads/image
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <arquivo-imagem>
```

**Response:**
```json
{
  "filePath": "/uploads/1234567890-imagem.jpg",
  "fileName": "imagem.jpg",
  "size": 245678
}
```

**Formatos aceitos:** JPEG, PNG, WEBP  
**Tamanho máximo:** 5MB

## Códigos de Status

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Requisição inválida
- `401` - Não autenticado
- `403` - Sem permissão
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

## Erros

Formato padrão de erro:

```json
{
  "statusCode": 400,
  "message": "Descrição do erro",
  "error": "Bad Request"
}
```

## Swagger Documentation

Para visualizar a documentação interativa completa, acesse:

```
http://localhost:3001/api/docs
```

## Rate Limiting

Não há rate limiting implementado atualmente. Recomenda-se implementar em produção.

## Versionamento

Atualmente na versão `v1`. Futuras versões serão prefixadas (`/api/v2/...`)

## WebSockets

Não implementado ainda. Planejado para futuras versões.

## Observações

1. Todos os timestamps estão em formato ISO 8601 (UTC)
2. IDs são UUIDs v4
3. Paginação não implementada (retorna todos os registros)
4. Filtros e ordenação limitados



