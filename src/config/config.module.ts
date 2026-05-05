import { Global, Module } from '@nestjs/common';
import { envSchema, type Env } from './env.schema';

export const ENV = 'ENV';

@Global()
@Module({
  providers: [
    {
      provide: ENV,
      useFactory: (): Env => {
        const parsed = envSchema.safeParse(process.env);
        if (!parsed.success) {
          console.error('Invalid environment configuration:', parsed.error.format());
          throw new Error('Invalid environment configuration — see logs above');
        }
        return parsed.data;
      },
    },
  ],
  exports: [ENV],
})
export class ConfigModule {}
