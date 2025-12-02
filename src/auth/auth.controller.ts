import { BadRequestException, Body, Controller, Get, HttpStatus, Post, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from './dto';
import * as interfaces from './interfaces';
import express from 'express';
import { ConfigService } from '@nestjs/config';
import { Cookie } from '@common/decorators/cookies-decorators';
import { CurrentUser, Public, Roles } from '@common/decorators';
import { UserResponse } from '@user/response';
import { RolesGuard } from './guards/roles.guard';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

const REFRESH_TOKEN = 'refreshtoken'


@ApiBearerAuth()
@ApiTags('auth')
@Public()
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService

  ) { }

  @ApiOperation({ summary: 'Реєстрація нового користувача в системі' })
  @ApiResponse({ status: 201, description: 'Успішне створення облікового запису.' })
  @ApiResponse({ status: 400, description: 'Не вдалось зареєструвати користувача.' })
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    const user = await this.authService.register(dto)
    if (!user) {
      throw new BadRequestException("Не вдалось створити користувача")
    }
    return new UserResponse(user);
  }

  @ApiOperation({ summary: 'Авторизація користувача в системі' })
  @ApiResponse({ status: 201, description: 'Успішна авторизація.' })
  @ApiResponse({ status: 400, description: 'Не вдалось увійти з вказаними даними.' })
  @Post('login')
  async login(@Body() dto: LoginDto, @Res() res: express.Response) {
    const tokens = await this.authService.login(dto);
    if (!tokens) {
      throw new BadRequestException("Не вдалось увійти з вказаними даними")
    }
    this.setRefreshTokentoCookies(tokens, res)
    //return { accessToken: tokens.accessToken }
    return tokens;
  }

  @ApiOperation({ summary: 'Видалення refresh токену з cookie' })
  @ApiResponse({ status: 200, description: 'Токен успішно видалено.' })
  @Get('logout')
  async logout(@Cookie(REFRESH_TOKEN) refreshToken: string, @Res() res: express.Response) {
    if (!refreshToken) {
      res.send(HttpStatus.OK);
      return;
    }
    await this.authService.deleteRefreshToken(refreshToken);
    res.cookie(REFRESH_TOKEN, '', { httpOnly: true, secure: true, expires: new Date() });
    res.send(HttpStatus.OK);
  }

  @ApiOperation({ summary: 'Отримання refresh токену з cookie' })
  @ApiResponse({ status: 200, description: 'Токен успішно отримано.' })
  @ApiResponse({ status: 401, description: 'Не авторизований.' })
  @Get('refresh-token')
  async refreshTokens(@Cookie(REFRESH_TOKEN) refreshToken: string, @Res() res: express.Response) {
    if (!refreshToken) {
      throw new UnauthorizedException("Не авторизований");
    }
    const tokens = await this.authService.refreshTokens(refreshToken);
    if (!tokens) {
      throw new UnauthorizedException();
    }
    this.setRefreshTokentoCookies(tokens, res);
  }


  private setRefreshTokentoCookies(tokens: interfaces.Tokens, res: express.Response) {
    if (!tokens) {
      throw new UnauthorizedException();
    }
    res.cookie(REFRESH_TOKEN, tokens.refreshToken.token, {
      httpOnly: true,
      sameSite: 'lax',
      expires: new Date(tokens.refreshToken.exp),
      secure: this.configService.get('NODE_ENV', 'development') === 'production',
      path: '/',
    });
    res.status(HttpStatus.CREATED).json({ accessToken: tokens.accessToken });
  }
}
