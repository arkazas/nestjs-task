import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserResponseDto } from './dto/user-response.dto';

@Controller()
export class UsersController {
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(
    @Request() req: { user: UserResponseDto },
  ): UserResponseDto {
    return new UserResponseDto(req.user.id, req.user.name);
  }
}
