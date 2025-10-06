import { Controller, Get, Ip, Req } from '@nestjs/common';
import type { Request as ExpressRequest } from 'express'; // ✅ FIXED: import type

@Controller('/user')
export class UserController {
  @Get()
  getUser(@Ip() ip:string, @Req() req: ExpressRequest) {
    console.log('---- Incoming Request ----');
    console.log('Host:', req.headers['host']);
    console.log('IP:', req.ip || req.socket.remoteAddress);
    console.log('URL:', req.originalUrl);
    console.log('Method:', req.method);
    console.log('----------------------------');
     console.log("this is ip address "+ip)
    return 'hello vishal';
  }
}
