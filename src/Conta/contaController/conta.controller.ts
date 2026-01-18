import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ContaService } from '../contaService/contas.service';
import { Conta } from '../entities/conta.entiti';

@Controller('/contas')
export class ContaController {
  constructor(private readonly ContaServices: ContaService) {}
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Conta[]> {
    return this.ContaServices.findAll();
  }

  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findAllById(@Param('id', ParseIntPipe) id: number): Promise<Conta> {
    return this.ContaServices.findAllById(id);
  }

  @Get('/nome/:nome')
  @HttpCode(HttpStatus.OK)
  findByName(@Param('nome') nome: string): Promise<Conta[]> {
    return this.ContaServices.findByname(nome);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() conta: Conta): Promise<Conta> {
    return this.ContaServices.create(conta);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() conta: Conta): Promise<Conta> {
    return this.ContaServices.update(conta);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.ContaServices.delete(id);
  }
}
