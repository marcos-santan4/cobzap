# 🚀 CobZap - Sistema SaaS de Cobrança via WhatsApp

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)
![PostgreSQL](https://img.shields.io/badge/postgresql-%3E%3D12-blue.svg)

Sistema completo e profissional de cobrança automatizada via WhatsApp com interface web moderna e intuitiva.

[⚡ Quick Start](QUICKSTART.md) • [📘 Documentação](INSTALLATION.md) • [📙 API](API.md) • [📗 Features](FEATURES.md)

</div>

---

## ✨ Sobre o Projeto

O **CobZap** é uma plataforma SaaS completa que permite automatizar cobranças via WhatsApp de forma profissional e eficiente. Com suporte multi-tenant, cada usuário pode gerenciar múltiplas instâncias WhatsApp, criar templates personalizados de mensagens e executar campanhas de cobrança automatizadas.

### 🎯 Principais Recursos

- 🔐 **Sistema de Autenticação Completo** com níveis de acesso (Admin/Usuário)
- 📱 **Múltiplas Instâncias WhatsApp** por usuário
- 💬 **Templates Personalizáveis** com variáveis dinâmicas
- 📊 **Campanhas Automatizadas** com revezamento de mensagens
- 🖼️ **Envio de Imagens** junto com as mensagens
- ⚙️ **Intervalo Configurável** entre envios (editável em tempo real)
- 📈 **Dashboard Completo** com estatísticas e métricas
- 🎨 **Interface Moderna** com tema verde e branco

## 🚀 Tecnologias

### Backend
- **NestJS** - Framework Node.js escalável
- **TypeORM** - ORM para TypeScript
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação stateless
- **whatsapp-web.js** - Integração WhatsApp
- **Swagger** - Documentação automática da API

### Frontend
- **Next.js 14** - Framework React com SSR
- **TailwindCSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes React modernos
- **React Query** - Data fetching e cache
- **Zustand** - Gerenciamento de estado
- **TypeScript** - Type safety

## 📦 Estrutura do Projeto

```
CobZap/
├── backend/              # API NestJS
│   ├── src/
│   │   ├── auth/        # Autenticação e autorização
│   │   ├── users/       # Gestão de usuários
│   │   ├── whatsapp/    # Gerenciamento de instâncias
│   │   ├── messages/    # Templates de mensagens
│   │   ├── campaigns/   # Campanhas de cobrança
│   │   └── uploads/     # Upload de arquivos
│   └── package.json
├── frontend/            # Interface Next.js
│   ├── src/
│   │   ├── app/        # Rotas e páginas
│   │   ├── components/ # Componentes React
│   │   ├── lib/        # Utilitários
│   │   └── store/      # Gerenciamento de estado
│   └── package.json
├── docker-compose.yml   # Configuração Docker
├── INSTALLATION.md      # Guia de instalação
├── FEATURES.md          # Lista de funcionalidades
├── API.md              # Documentação da API
└── README.md
```

## ⚡ Início Rápido

### Pré-requisitos
- Node.js 18+
- PostgreSQL 12+
- Google Chrome (para WhatsApp Web)

### Instalação Automática

```bash
# Clone o repositório
git clone <seu-repositorio>
cd CobZap

# Execute o script de instalação
chmod +x setup.sh
./setup.sh

# Configure o banco de dados PostgreSQL
psql -U postgres
CREATE DATABASE cobzap;

# Inicie ambos os servidores
chmod +x start-dev.sh
./start-dev.sh
```

### Instalação Manual

```bash
# Backend
cd backend
npm install
cp .env.example .env
# Edite o .env com suas configurações
npm run start:dev

# Frontend (em outro terminal)
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Primeiro Acesso

1. Acesse: http://localhost:3000
2. Login padrão:
   - **Email:** admin@cobzap.com
   - **Senha:** Admin@123

> ⚠️ **Importante:** Altere a senha padrão imediatamente!

## 📖 Documentação

- 📘 [Guia de Instalação Completo](INSTALLATION.md)
- 📗 [Lista de Funcionalidades](FEATURES.md)
- 📙 [Documentação da API](API.md)
- 📕 [Swagger/OpenAPI](http://localhost:3001/api/docs)

## 🎯 Casos de Uso

- **Empresas**: Cobrança automatizada e redução de inadimplência
- **Contadores**: Avisos de tributos e prazos
- **Prestadores de Serviço**: Cobrança de mensalidades
- **E-commerce**: Recuperação de boletos vencidos

## 🖼️ Screenshots

### Dashboard Usuário
Interface limpa e intuitiva com métricas em tempo real.

### Gerenciamento de WhatsApp
Conexão fácil via QR Code e status em tempo real.

### Templates de Mensagens
Criação de mensagens personalizadas com variáveis dinâmicas.

## 🐳 Docker

Execute com Docker Compose:

```bash
docker-compose up -d
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor, leia o [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes.

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [Seu Nome]

## 🌟 Agradecimentos

- [NestJS](https://nestjs.com/)
- [Next.js](https://nextjs.org/)
- [whatsapp-web.js](https://wwebjs.dev/)
- [shadcn/ui](https://ui.shadcn.com/)

## 📞 Suporte

- 📧 Email: suporte@cobzap.com
- 💬 Discord: [Link do servidor]
- 🐛 Issues: [GitHub Issues](link)

---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela! ⭐**

</div>

