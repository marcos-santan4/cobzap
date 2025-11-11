#!/bin/bash

echo "🚀 Iniciando CobZap em modo desenvolvimento..."
echo ""

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para limpar processos ao sair
cleanup() {
    echo ""
    echo "🛑 Encerrando servidores..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Inicia o backend
echo -e "${BLUE}📡 Iniciando backend...${NC}"
cd backend
npm run start:dev &
BACKEND_PID=$!
cd ..

# Aguarda 3 segundos
sleep 3

# Inicia o frontend
echo -e "${GREEN}🎨 Iniciando frontend...${NC}"
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "============================================="
echo -e "${GREEN}✅ Servidores iniciados!${NC}"
echo "============================================="
echo ""
echo "📡 Backend: http://localhost:3001"
echo "📚 API Docs: http://localhost:3001/api/docs"
echo "🎨 Frontend: http://localhost:3000"
echo ""
echo "Pressione Ctrl+C para encerrar ambos os servidores"
echo ""

# Mantém o script rodando
wait



