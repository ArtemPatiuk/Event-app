import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsISO8601, IsOptional, IsString } from 'class-validator';

export class UpdateEventDto {
	@ApiProperty({ example: 'День народження', description: 'Назва події' })
	@IsOptional()
	@IsString()
	title?: string;

	@ApiProperty({ example: 'Святкування з друзями', description: 'Опис події' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiProperty({ example: '2025-12-10', description: 'Дата події у форматі ISO' })
	@IsOptional()
	@IsISO8601()
	date?: string;

	@ApiPropertyOptional({ example: true, description: 'Чи публічна подія' })
	@IsOptional()
	@IsBoolean()
	isPublic?: boolean;
}
