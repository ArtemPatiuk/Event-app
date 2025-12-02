import { IsBoolean, IsISO8601, IsOptional, IsString } from 'class-validator';

export class UpdateEventDto {
	@IsOptional()
	@IsString()
	title?: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsISO8601()
	date?: string;

	@IsOptional()
	@IsBoolean()
	isPublic?: boolean;
}
