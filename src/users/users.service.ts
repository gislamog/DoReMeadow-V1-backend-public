import { Injectable } from '@nestjs/common';
import type { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  // Clerk owns identity; the first authenticated request from a given
  // authSub is what creates the matching local row.
  async findOrCreateByAuthSub(authSub: string): Promise<User> {
    const existing = await this.prisma.user.findUnique({ where: { authSub } });
    if (existing) return existing;

    return this.prisma.user.create({ data: { authSub } });
  }
}
