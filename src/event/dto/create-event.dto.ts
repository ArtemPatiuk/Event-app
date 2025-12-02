import { IsBoolean, IsISO8601, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateEventDto {
	@IsString()
	@IsNotEmpty()
	title: string;

	@IsString()
	@IsNotEmpty()
	description: string;

	@IsISO8601()
	date: string;

	@IsOptional()
	@IsBoolean()
	isPublic?: boolean;
}
