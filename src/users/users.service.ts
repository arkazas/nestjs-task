import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PublicUser, StoredUser } from './users.types';

@Injectable()
export class UsersService {
  private readonly users: StoredUser[] = [
    {
      id: 1,
      name: 'john',
      passwordHash: bcrypt.hashSync('changeme', 10),
    },
    {
      id: 2,
      name: 'maria',
      passwordHash: bcrypt.hashSync('guess', 10),
    },
  ];

  findByName(name: string): StoredUser | undefined {
    return this.users.find((user) => user.name === name);
  }

  toPublicUser(user: StoredUser): PublicUser {
    return {
      id: user.id,
      name: user.name,
    };
  }
}
