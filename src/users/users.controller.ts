import { Controller, Get, UseGuards } from '@nestjs/common';
import { ClerkAuthGuard } from '../auth/clerk-auth.guard.js';
import { CurrentUserSub } from '../auth/current-user.decorator.js';
import { UsersService } from './users.service.js';
import type { User } from '@prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me')
  @UseGuards(ClerkAuthGuard)
  me(@CurrentUserSub() authSub: string): Promise<User> {
    return this.users.findOrCreateByAuthSub(authSub);
  }
}
