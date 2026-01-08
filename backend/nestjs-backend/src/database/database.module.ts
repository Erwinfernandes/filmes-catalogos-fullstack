import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as mysql from 'mysql2/promise'; // Use o modo promise
import { DATABASE_CONNECTION } from './database.constants';

const databaseProviders = [
    {
        provide: DATABASE_CONNECTION,
        useFactory: async (configService: ConfigService) => {
            return mysql.createPool({
                host: configService.get<string>('DB_HOST'),
                user: configService.get<string>('DB_USER'),
                password: configService.get<string>('DB_PASSWORD'),
                database: configService.get<string>('DB_NAME'),
                port: parseInt(configService.get<string>('DB_PORT') || '3306', 10),
            });
        },
        inject: [ConfigService], // Injete o serviço de configuração
    },
];

@Module({
    providers: [...databaseProviders],
    exports: [...databaseProviders], // Exporta o pool para ser usado em outros módulos
})
export class DatabaseModule { }