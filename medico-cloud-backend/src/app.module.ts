import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',     // ou ton host PostgreSQL
  port: 5432,            // port PostgreSQL standard
  username: 'root',      // à adapter
  password: 'root',   // à adapter
  database: 'medico_db', 
  entities: [User, /* tes autres entités */],
  synchronize: true,     // utile en dev — à désactiver en prod
}),

    UsersModule,
  ],
})
export class AppModule {}
