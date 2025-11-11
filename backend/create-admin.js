const { Client } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function createAdmin() {
  console.log('🔐 Criando usuário Admin...\n');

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

    // Verifica se a tabela existe
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);

    if (!tableCheck.rows[0].exists) {
      console.log('⚠️  Tabela "users" não existe. Execute o backend primeiro para criar as tabelas.\n');
      console.log('Execute: cd backend && npm run start:dev\n');
      process.exit(1);
    }

    // Email e senha do admin
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@cobzap.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const adminName = 'Administrador';

    // Verifica se já existe
    const existingUser = await client.query(
      'SELECT * FROM users WHERE email = $1',
      [adminEmail]
    );

    if (existingUser.rows.length > 0) {
      console.log('⚠️  Usuário admin já existe!\n');
      console.log(`Email: ${adminEmail}`);
      console.log('Senha: A que você configurou no .env\n');
      
      // Atualiza a senha caso queira
      const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
      });

      readline.question('Deseja RESETAR a senha? (s/n): ', async (answer) => {
        if (answer.toLowerCase() === 's' || answer.toLowerCase() === 'sim') {
          const hashedPassword = await bcrypt.hash(adminPassword, 10);
          await client.query(
            'UPDATE users SET password = $1 WHERE email = $2',
            [hashedPassword, adminEmail]
          );
          console.log('\n✅ Senha resetada com sucesso!');
          console.log(`Email: ${adminEmail}`);
          console.log(`Senha: ${adminPassword}\n`);
        } else {
          console.log('\n❌ Operação cancelada.\n');
        }
        readline.close();
        await client.end();
      });
      
      return;
    }

    // Cria o hash da senha
    console.log('🔒 Gerando hash da senha...');
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Insere o usuário admin
    await client.query(`
      INSERT INTO users (id, email, name, password, role, "isActive", "createdAt", "updatedAt")
      VALUES (
        gen_random_uuid(),
        $1,
        $2,
        $3,
        'admin',
        true,
        NOW(),
        NOW()
      )
    `, [adminEmail, adminName, hashedPassword]);

    console.log('\n✅ Usuário Admin criado com sucesso!\n');
    console.log('═══════════════════════════════════');
    console.log(`📧 Email: ${adminEmail}`);
    console.log(`🔑 Senha: ${adminPassword}`);
    console.log('═══════════════════════════════════\n');
    console.log('Agora você pode fazer login no sistema!\n');

  } catch (error) {
    console.error('❌ Erro:', error.message);
    console.error('\nDetalhes do erro:');
    console.error(error);
  } finally {
    await client.end();
  }
}

createAdmin();


