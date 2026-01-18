import { HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';
import { Conta } from '../entities/conta.entiti';

export class ContaService {
  constructor(
    @InjectRepository(Conta)
    private contaRepository: Repository<Conta>,
  ) {}

  async findAll(): Promise<Conta[]> {
    return await this.contaRepository.find();
  }

  async findAllById(id: number): Promise<Conta> {
    const contas = await this.contaRepository.findOne({
      where: {
        id,
      },
    });
    if (!contas) {
      throw new HttpException(
        'Não Encontramos sua conta no sistema',
        HttpStatus.NOT_FOUND,
      );
    }
    return contas;
  }

  async findByname(nome: string): Promise<Conta[]> {
    return await this.contaRepository.find({
      where: {
        nome: ILike(`%${nome}%`),
      },
    });
  }

  async create(conta: Conta): Promise<Conta> {
    return await this.contaRepository.save(conta);
  }

  async update(conta: Conta): Promise<Conta> {
    await this.findAllById(conta.id);
    return await this.contaRepository.save(conta);
  }

  async delete(id: number): Promise<DeleteResult> {
    await this.findAllById(id);
    return await this.contaRepository.delete(id);
  }
}
