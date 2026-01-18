import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContaController } from './contaController/conta.controller';
import { ContaService } from './contaService/contas.service';
import { Conta } from './entities/conta.entiti';

@Module({
  imports: [TypeOrmModule.forFeature([Conta])],
  providers: [ContaService],
  controllers: [ContaController],
  exports: [],
})
export class Contamodule {}
