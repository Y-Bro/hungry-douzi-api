import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ENV } from './config/config.module';
import type { Env } from './config/env.schema';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      inject: [ENV],
      useFactory: (env: Env) => ({
        type: 'postgres' as const,
        url: env.DATABASE_URL,
        entities: [__dirname + '/**/*.entity.{ts,js}'],
        migrationsRun: false,
        synchronize: false,
        logging: env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
      }),
    }),
    HealthModule,
  ],
})
export class AppModule {}
