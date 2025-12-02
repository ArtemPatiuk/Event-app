import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBooleanString, IsOptional, IsPositive, IsISO8601 } from 'class-validator';

export class FilterEventsDto {
	@ApiPropertyOptional({ example: '2025-12-10', description: 'Фільтр за датою' })
	@IsOptional()
	@IsISO8601()
	date?: string;

	@ApiPropertyOptional({ example: true, description: 'Фільтр на публічність' })
	@IsOptional()
	@IsBooleanString()
	isPublic?: 'true' | 'false';

	@ApiPropertyOptional({ example: 1, description: 'Номер сторінки для пагінації' })
	@IsOptional()
	@IsPositive()
	page?: number = 1;

	@ApiPropertyOptional({ example: 1, description: 'Номер сторінки для пагінації' })
	@IsOptional()
	@IsPositive()
	limit?: number = 10;
}
