import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contamodule } from './Conta/conta.module';
import { Conta } from './Conta/entities/conta.entiti';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'db_conta',
      entities: [Conta],
      synchronize: true,
    }),
    Contamodule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
