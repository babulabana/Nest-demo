import { Controller, Get } from '@nestjs/common';

@Controller("/users")
export class UsersController {
  @Get('/profile')
  getProfile() {
    return { name: 'vishal', age: 23, city: 'ahmedabad' };
  }
}
