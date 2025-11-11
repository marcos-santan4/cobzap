const { Client } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function createTestData() {
  console.log('🚀 Criando dados de teste...\n');

  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE || 'cobzap',
  });

  try {
    await client.connect();
    console.log('✅ Conectado ao banco de dados\n');

    // 1. Criar usuário Marcos Santana
    console.log('👤 Criando usuário Marcos Santana...');
    
    const marcosEmail = 'marcos.soares@dissulba.com.br';
    const marcosPassword = 'Marcos@123';
    const hashedPassword = await bcrypt.hash(marcosPassword, 10);

    // Verifica se já existe
    const existingMarcos = await client.query(
      'SELECT * FROM users WHERE email = $1',
      [marcosEmail]
    );

    let marcosId;
    if (existingMarcos.rows.length > 0) {
      console.log('   ⚠️  Usuário Marcos já existe');
      marcosId = existingMarcos.rows[0].id;
    } else {
      const result = await client.query(`
        INSERT INTO users (id, email, name, password, role, "isActive", "createdAt", "updatedAt")
        VALUES (
          gen_random_uuid(),
          $1,
          'Marcos Santana',
          $2,
          'user',
          true,
          NOW(),
          NOW()
        )
        RETURNING id
      `, [marcosEmail, hashedPassword]);
      
      marcosId = result.rows[0].id;
      console.log('   ✅ Usuário Marcos criado com sucesso!');
    }

    console.log(`   📧 Email: ${marcosEmail}`);
    console.log(`   🔑 Senha: ${marcosPassword}\n`);

    // 2. Criar clientes
    console.log('👥 Criando clientes de teste...\n');

    const customers = [
      { name: 'Mãe❤️👸', phone: '73988435001' },
      { name: 'Marcelo', phone: '73988575583' },
      { name: 'Pedrão', phone: '73988817571' },
      { name: 'Miguel 🥀', phone: '73988370957' },
    ];

    for (const customer of customers) {
      // Verifica se já existe
      const existing = await client.query(
        'SELECT * FROM customers WHERE "phoneNumber" = $1 AND "userId" = $2',
        [customer.phone, marcosId]
      );

      if (existing.rows.length > 0) {
        console.log(`   ⚠️  Cliente ${customer.name} já existe`);
      } else {
        await client.query(`
          INSERT INTO customers (id, name, "phoneNumber", "userId", "isActive", "createdAt", "updatedAt")
          VALUES (
            gen_random_uuid(),
            $1,
            $2,
            $3,
            true,
            NOW(),
            NOW()
          )
        `, [customer.name, customer.phone, marcosId]);
        
        console.log(`   ✅ Cliente ${customer.name} (${customer.phone}) criado!`);
      }
    }

    console.log('\n═══════════════════════════════════════════════');
    console.log('✅ DADOS DE TESTE CRIADOS COM SUCESSO!');
    console.log('═══════════════════════════════════════════════');
    console.log('\n👤 USUÁRIO CRIADO:');
    console.log(`   Nome: Marcos Santana`);
    console.log(`   Email: ${marcosEmail}`);
    console.log(`   Senha: ${marcosPassword}`);
    console.log(`   Tipo: user`);
    console.log('\n👥 CLIENTES CRIADOS (vinculados ao Marcos):');
    customers.forEach(c => {
      console.log(`   • ${c.name} - ${c.phone}`);
    });
    console.log('\n📱 PRÓXIMOS PASSOS:');
    console.log('   1. Faça login com as credenciais do Marcos');
    console.log('   2. Vá em "WhatsApp" e conecte uma instância');
    console.log('   3. Vá em "Clientes" para ver os contatos');
    console.log('   4. Crie uma campanha com intervalo de 15000ms (15 segundos)');
    console.log('\n');

  } catch (error) {
    console.error('❌ Erro:', error.message);
    console.error('\nDetalhes:', error);
  } finally {
    await client.end();
  }
}

createTestData();


