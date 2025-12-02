import { IsBooleanString, IsOptional, IsPositive, IsISO8601 } from 'class-validator';

export class FilterEventsDto {
	@IsOptional()
	@IsISO8601()
	date?: string;

	@IsOptional()
	@IsBooleanString()
	isPublic?: 'true' | 'false';

	@IsOptional()
	@IsPositive()
	page?: number = 1;

	@IsOptional()
	@IsPositive()
	limit?: number = 10;
}
