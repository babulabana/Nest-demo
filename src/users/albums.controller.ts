import { Controller, Get, Req } from '@nestjs/common';

@Controller("albums")
export class AlbumsController {
  @Get("photo")
  getAlbums(@Req() req: Request) {
    return { message: 'this is albums endpoints' };
  }
}
