import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',     // ou ton host MySQL
  port: 3306,            // port MySQL standard
  username: 'root',      // à adapter
  password: 'root',   // à adapter
  database: 'medico_db', // nom de ta base MySQL
  entities: [User, /* tes autres entités */],
  synchronize: true,     // utile en dev — à désactiver en prod
}),

    UsersModule,
  ],
})
export class AppModule {}
