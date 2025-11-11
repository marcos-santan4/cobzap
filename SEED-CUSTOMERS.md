# 👥 Como Criar Clientes de Teste

## Script Automático

Criado um script que adiciona automaticamente os 4 clientes de teste com seus números reais:

```bash
cd backend
node seed-customers.js
```

## Clientes que serão criados:

1. **Mãe❤️👸**
   - Telefone: 5573988435001
   - Email: mae@teste.com

2. **Marcelo**
   - Telefone: 5573988575583
   - Email: marcelo@teste.com

3. **Pedrão**
   - Telefone: 5573988817571
   - Email: pedrao@teste.com

4. **Miguel 🥀**
   - Telefone: 557388370957
   - Email: miguel@teste.com

## ⚙️ Configurações Aplicadas

✅ **Intervalo de envio alterado para 15 segundos** (15000ms)
- Aplicado em: `backend/src/whatsapp/entities/whatsapp-instance.entity.ts`
- Aplicado em: `backend/src/whatsapp/dto/create-whatsapp-instance.dto.ts`

## 📝 Notas

- Os clientes serão vinculados ao usuário admin automaticamente
- Se já existirem, o script não duplicará
- Números já estão formatados com código do país (55 + DDD)

## 🔄 Executando o Script

```bash
# 1. Certifique-se que o backend está rodando
cd backend
npm run start:dev

# 2. Em outro terminal, execute o script
cd backend
node seed-customers.js
```

Você verá:
```
✅ Clientes criados com sucesso!
  - Mãe❤️👸: 5573988435001
  - Marcelo: 5573988575583
  - Pedrão: 5573988817571
  - Miguel 🥀: 557388370957
```

## ✅ Verificar no Sistema

1. Faça login em http://localhost:3000
2. Vá em **Clientes** no menu
3. Você verá os 4 clientes cadastrados
4. Pronto para usar em campanhas!

