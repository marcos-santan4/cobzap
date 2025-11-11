import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
  ) {}

  async create(createDto: CreateCustomerDto, userId: string): Promise<Customer> {
    const customer = this.customerRepository.create({
      ...createDto,
      userId,
    });

    return this.customerRepository.save(customer);
  }

  async findAll(userId: string, userRole: string): Promise<Customer[]> {
    if (userRole === 'admin') {
      return this.customerRepository.find({
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
    }

    return this.customerRepository.find({
      where: { userId },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string, userId: string, userRole: string): Promise<Customer> {
    const customer = await this.customerRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!customer) {
      throw new NotFoundException('Cliente não encontrado');
    }

    if (userRole !== 'admin' && customer.userId !== userId) {
      throw new ForbiddenException('Acesso negado');
    }

    return customer;
  }

  async update(
    id: string,
    updateDto: UpdateCustomerDto,
    userId: string,
    userRole: string,
  ): Promise<Customer> {
    const customer = await this.findOne(id, userId, userRole);

    Object.assign(customer, updateDto);

    return this.customerRepository.save(customer);
  }

  async remove(id: string, userId: string, userRole: string): Promise<void> {
    const customer = await this.findOne(id, userId, userRole);
    await this.customerRepository.remove(customer);
  }

  async findByUserId(userId: string): Promise<Customer[]> {
    return this.customerRepository.find({
      where: { userId, isActive: true },
      order: { name: 'ASC' },
    });
  }
}
