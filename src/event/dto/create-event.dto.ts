import { IsBoolean, IsISO8601, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';


export class CreateEventDto {
	@ApiProperty({ example: 'День народження', description: 'Назва події' })
	@IsString()
	@IsNotEmpty()
	title: string;

	@ApiProperty({ example: 'Святкування з друзями', description: 'Опис події' })
	@IsString()
	@IsNotEmpty()
	description: string;

	@ApiProperty({ example: '2025-12-10', description: 'Дата події у форматі ISO' })
	@IsISO8601()
	date: string;

	@ApiPropertyOptional({ example: true, description: 'Чи публічна подія' })
	@IsOptional()
	@IsBoolean()
	isPublic?: boolean;
}
