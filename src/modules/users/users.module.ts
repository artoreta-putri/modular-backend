import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // WAJIB: agar service bisa dipakai modul lain (Orders)
})
export class UsersModule {}
