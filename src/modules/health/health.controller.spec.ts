import { Test } from '@nestjs/testing';
import { describe, it, expect, beforeAll } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  let controller: HealthController;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();
    controller = moduleRef.get(HealthController);
  });

  it('returns ok', () => {
    expect(controller.check()).toEqual({ status: 'ok' });
  });
});
