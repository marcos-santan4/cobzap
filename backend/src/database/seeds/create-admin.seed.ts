import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../users/entities/user.entity';

export class CreateAdminSeed {
  public async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);

    // Verifica se já existe um admin
    const existingAdmin = await userRepository.findOne({
      where: { email: process.env.ADMIN_EMAIL || 'admin@cobzap.com' },
    });

    if (existingAdmin) {
      console.log('Admin já existe, pulando seed...');
      return;
    }

    // Cria o admin
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD || 'Admin@123',
      10,
    );

    const admin = userRepository.create({
      email: process.env.ADMIN_EMAIL || 'admin@cobzap.com',
      name: 'Administrador',
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
    });

    await userRepository.save(admin);

    console.log('✅ Admin criado com sucesso!');
    console.log(`   Email: ${admin.email}`);
    console.log(`   Senha: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
  }
}



