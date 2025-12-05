import { Controller, Post, Body, UseGuards, Get, Req } from '@nestjs/common';
import { RegisterDto, LoginDto } from './dtos/auth.dto';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from './Role.decorator';
import { Role } from './roles.enum';
import { RolesGuard } from './roles.gaurd';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN, Role.USER)
  @Get('me')
  me(@Req() req) {
    return req.user;
  }
}
