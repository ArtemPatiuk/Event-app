import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';
export class CreateUserDto {
	@ApiProperty({ example: 'test@gmail.com', description: "Адреса пошти" })
	@IsString()
	@IsEmail()
	email: string;

	@ApiProperty({ example: 'password', description: "Пароль" })
	@IsString()
	@Length(6, 32)
	password: string;
}