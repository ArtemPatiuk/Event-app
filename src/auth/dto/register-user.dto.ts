import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class RegisterDto {

	@ApiProperty({ example: 'test@gmail.com', description: 'Email користувача' })
	@IsEmail()
	email: string;


	@ApiProperty({ example: 'example_password', description: 'Пароль користувача' })
	@IsString()
	@Length(6, 32)
	password: string;

}