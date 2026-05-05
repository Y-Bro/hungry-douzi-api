import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { describe, it, expect, vi } from 'vitest';
import { AllExceptionsFilter } from './all-exceptions.filter';

function makeHost(): {
  host: ArgumentsHost;
  status: ReturnType<typeof vi.fn>;
  send: ReturnType<typeof vi.fn>;
} {
  const status = vi.fn().mockReturnThis();
  const send = vi.fn().mockReturnThis();
  const reply = { status, send };
  const request = { id: 'req-1' };
  const host = {
    switchToHttp: () => ({
      getResponse: () => reply,
      getRequest: () => request,
    }),
  } as unknown as ArgumentsHost;
  return { host, status, send };
}

describe('AllExceptionsFilter', () => {
  it('shapes HttpException as JSON envelope', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, send } = makeHost();
    filter.catch(new HttpException('not found', HttpStatus.NOT_FOUND), host);
    expect(status).toHaveBeenCalledWith(404);
    expect(send).toHaveBeenCalledWith({
      error: { code: 'HttpException', message: 'not found', requestId: 'req-1' },
    });
  });

  it('shapes unknown errors as 500', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, send } = makeHost();
    filter.catch(new Error('boom'), host);
    expect(status).toHaveBeenCalledWith(500);
    expect(send).toHaveBeenCalledWith({
      error: { code: 'InternalServerError', message: 'Internal server error', requestId: 'req-1' },
    });
  });
});
