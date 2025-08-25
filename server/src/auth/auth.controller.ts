import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() body: { username: string; password: string }) {
    const { username, password } = body || {} as any;
    if (!username || !password) throw new UnauthorizedException('Missing credentials');

    let role: 'admin' | 'user' | null = null;
    if (username === 'admin' && password === 'admin') role = 'admin';
    if (username === 'user' && password === 'user') role = 'user';
    if (!role) throw new UnauthorizedException('Invalid username or password');

    const token = jwt.sign({ sub: username, role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
    return { token, role, username };
  }
}
