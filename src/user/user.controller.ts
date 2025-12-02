import { Body, ClassSerializerInterceptor, Controller, Delete, Get, NotFoundException, Param, ParseUUIDPipe, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { UserResponse } from './response';
import { CreateUserDto } from './dto';
import { CurrentUser, Roles } from '@common/decorators';
import * as interfaces from '@auth/interfaces';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { RolesGuard } from '@auth/guards/roles.guard';
import { Role } from '@prisma/client';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponse> {
    const user = await this.userService.save(dto);

    return new UserResponse(user);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin')
  me(@CurrentUser() user: interfaces.JwtPayload) {
    return user;
  }


  @UseInterceptors(ClassSerializerInterceptor)
  @Get(":idOrEmail")
  async findOneUser(@Param('idOrEmail') idOrEmail: string): Promise<UserResponse> {
    const user = await this.userService.findOne(idOrEmail);

    if (!user) {
      throw new NotFoundException('Користувача не знайдено');
    }

    return new UserResponse(user);
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.userService.delete(id, user)
  }



}


