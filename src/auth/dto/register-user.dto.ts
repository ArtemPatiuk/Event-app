import { IsEmail, IsString, Length } from 'class-validator';

export class RegisterDto {
	@IsEmail()
	email: string;

	@IsString()
	@Length(6, 32)
	password: string;

}