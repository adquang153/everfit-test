import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Username = createParamDecorator(
  (_, ctx: ExecutionContext): string => {
    const req = ctx.switchToHttp();
    const username = req.getRequest().headers.username;

    return username;
  },
);
