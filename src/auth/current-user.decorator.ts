import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedRequest } from './clerk-auth.guard.js';

// Reads the authSub that ClerkAuthGuard already verified and attached to
// the request. Only usable on routes guarded by ClerkAuthGuard.
export const CurrentUserSub = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    return request.authSub;
  },
);
