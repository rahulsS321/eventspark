import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

const USERS = [ { id: 'o1', email: 'organizer@eventspark.local', password: 'Organizer123', role: 'organizer' } ];

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}
  login(email: string, password: string) {
    const u = USERS.find(x => x.email === email && x.password === password);
    if (!u) throw new UnauthorizedException('Invalid');
    return { accessToken: this.jwt.sign({ sub: u.id, email: u.email, role: u.role }) };
  }
}
