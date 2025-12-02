import { Body, ClassSerializerInterceptor, Controller, Delete, Get, NotFoundException, Param, ParseUUIDPipe, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { UserResponse } from './response';
import { CreateUserDto } from './dto';
import { CurrentUser, Roles } from '@common/decorators';
import * as interfaces from '@auth/interfaces';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { RolesGuard } from '@auth/guards/roles.guard';
import { Role } from '@prisma/client';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';



@ApiTags('User')
@ApiBearerAuth()
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @ApiOperation({ summary: 'Створити нового користувача' })
  @ApiResponse({ status: 201, description: 'Користувача створено.' })
  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  async createUser(@Body() dto: CreateUserDto): Promise<UserResponse> {
    const user = await this.userService.save(dto);

    return new UserResponse(user);
  }

  @ApiOperation({ summary: 'Отримати користувача по email або id' })
  @ApiResponse({ status: 200, description: 'Користувача знайдено' })
  @ApiResponse({ status: 404, description: 'Користувача не знайдено' })
  @UseInterceptors(ClassSerializerInterceptor)
  @Get(":idOrEmail")
  async findOneUser(@Param('idOrEmail') idOrEmail: string): Promise<UserResponse> {
    const user = await this.userService.findOne(idOrEmail);

    if (!user) {
      throw new NotFoundException('Користувача не знайдено');
    }

    return new UserResponse(user);
  }

  @ApiOperation({ summary: 'Видалити користувача' })
  @ApiResponse({ status: 200, description: 'Користувача видалено' })
  @ApiResponse({ status: 403, description: 'Доступ заборонено' })
  @Delete(':id')
  async deleteUser(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.userService.delete(id, user)
  }



}


