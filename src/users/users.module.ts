import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { AlbumsController } from './albums.controller';
import { UsersallController } from './usersall.controller';

@Module({
  imports:[],
  controllers: [UsersController,AlbumsController,UsersallController],
})
export class UsersModule {}
