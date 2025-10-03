import {
  Controller,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Post,
  Redirect,
  Req,
  Res,
} from '@nestjs/common';

import type { Request, Response } from 'express';
import { url } from 'inspector';

@Controller('albums')
export class AlbumsController {
  // @HttpCode(201)
  @HttpCode(HttpStatus.OK)
  @Post('/')
  @Header('cache-control', 'none')
  @Header('x-name', 'vishal')
  @Redirect('/albums/account', 302)
  getAlbums(@Req() req: Request, @Res() res: Response) {
    const rn = ~(Math.random() * 10 + 1);
    if (rn < 5) {
      return {
        url: '/albums/account',
        statuscode: 302,
      };
    } else {
      return {
        url: '/albums/wallet',
        statuscode: 302,
      };
    }

    //  res.status(201).json({ message: 'this is albums endpoint' });
  }
  @Get('/account')
  redirectRoute() {
    return 'working account';
  }
  @Get('/wallet')
  redirectwallet() {
    return 'working wallet';
  }
}
