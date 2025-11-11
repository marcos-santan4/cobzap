const { Client } = require('pg');
require('dotenv').config();

async function seedCustomers() {
  console.log('👥 Criando clientes de teste...\n');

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

    // Busca o usuário admin para vincular os clientes
    const adminResult = await client.query(
      "SELECT id FROM users WHERE role = 'admin' LIMIT 1"
    );

    if (adminResult.rows.length === 0) {
      console.log('❌ Nenhum usuário admin encontrado!');
      console.log('Execute primeiro: node create-admin.js\n');
      process.exit(1);
    }

    const adminId = adminResult.rows[0].id;
    console.log(`✅ Admin encontrado: ${adminId}\n`);

    // Clientes de teste com os números reais fornecidos
    const customers = [
      {
        name: 'Mãe❤️👸',
        phoneNumber: '5573988435001',
        email: 'mae@teste.com',
        notes: 'Cliente teste - Mãe'
      },
      {
        name: 'Marcelo',
        phoneNumber: '5573988575583',
        email: 'marcelo@teste.com',
        notes: 'Cliente teste - Marcelo'
      },
      {
        name: 'Pedrão',
        phoneNumber: '5573988817571',
        email: 'pedrao@teste.com',
        notes: 'Cliente teste - Pedrão'
      },
      {
        name: 'Miguel 🥀',
        phoneNumber: '557388370957',
        email: 'miguel@teste.com',
        notes: 'Cliente teste - Miguel'
      }
    ];

    console.log('Criando clientes...\n');

    for (const customer of customers) {
      // Verifica se já existe
      const existing = await client.query(
        'SELECT id FROM customers WHERE "phoneNumber" = $1',
        [customer.phoneNumber]
      );

      if (existing.rows.length > 0) {
        console.log(`⚠️  Cliente ${customer.name} já existe, pulando...`);
        continue;
      }

      // Insere o cliente
      await client.query(`
        INSERT INTO customers (id, name, "phoneNumber", email, notes, "isActive", "userId", "createdAt", "updatedAt")
        VALUES (
          gen_random_uuid(),
          $1,
          $2,
          $3,
          $4,
          true,
          $5,
          NOW(),
          NOW()
        )
      `, [customer.name, customer.phoneNumber, customer.email, customer.notes, adminId]);

      console.log(`✅ Cliente criado: ${customer.name} (${customer.phoneNumber})`);
    }

    console.log('\n═══════════════════════════════════');
    console.log('✅ Clientes criados com sucesso!');
    console.log('═══════════════════════════════════\n');
    console.log('Clientes disponíveis:');
    customers.forEach(c => {
      console.log(`  - ${c.name}: ${c.phoneNumber}`);
    });
    console.log('\n');

  } catch (error) {
    console.error('❌ Erro:', error.message);
    console.error(error);
  } finally {
    await client.end();
  }
}

seedCustomers();

