import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateEventDto, FilterEventsDto, UpdateEventDto } from './dto';
import { JwtPayload } from '@auth/interfaces';
import { Role } from '@prisma/client';
import { EventGateway } from './event.gateway';

@Injectable()
export class EventService {
	constructor(
		private readonly prismaService: PrismaService,
		private readonly eventGateway: EventGateway,
	) { }

	async create(dto: CreateEventDto, user: JwtPayload) {
		const date = new Date(dto.date);
		const newEvent = await this.prismaService.event.create({
			data: {
				title: dto.title,
				description: dto.description,
				date,
				isPublic: dto.isPublic,
				ownerId: user.id,
			},
		});
		this.eventGateway.broadcastNewEvent(newEvent);

		return newEvent

	}

	async findOneEvent(id: string, user: JwtPayload) {
		const event = await this.prismaService.event.findUnique({ where: { id } });
		if (!event) {
			throw new NotFoundException('Подію не знайдено');
		}
		if (user && user.roles?.includes(Role.ADMIN)) return event;

		if (user && event.ownerId === user.id) return event;

		if (event.isPublic) return event;

		throw new ForbiddenException('Доступи до події заборонений');
	}

	async findAllEvents(user: JwtPayload, query: FilterEventsDto) {
		const { date, isPublic, page = 1, limit = 10 } = query;

		const where: any = {};
		if (date) {
			where.date = new Date(date);
		}
		if (isPublic !== undefined) {
			where.isPublic = isPublic === 'true';
		}
		if (!user.roles.includes('ADMIN')) {
			where.OR = [
				{ isPublic: true },
				{ ownerId: user.id },
			];
		}

		const take = Number(limit);
		const skip = (Number(page) - 1) * take;

		return this.prismaService.event.findMany({
			where,
			take,
			skip,
			orderBy: { date: 'asc' },
		});
	}
	async update(id: string, dto: UpdateEventDto, user: JwtPayload) {
		const event = await this.prismaService.event.findUnique({ where: { id } });

		if (!event) {
			throw new NotFoundException('Подію не знайдено');
		}
		if (event.ownerId !== user.id && !user.roles.includes('ADMIN')) {
			throw new ForbiddenException('Доступ заборонено');
		}

		return this.prismaService.event.update({
			where: { id },
			data: {
				...dto,
				date: dto.date ? new Date(dto.date) : undefined,
			}
		});
	}


	async remove(id: string, user: JwtPayload) {
		const event = await this.prismaService.event.findUnique({ where: { id } });
		if (!event) {
			throw new NotFoundException('Подію не знайдено');
		}

		if (event.ownerId !== user.id && !user.roles?.includes(Role.ADMIN)) {
			throw new ForbiddenException('Доступ заборонено');
		}

		return this.prismaService.event.delete({ where: { id } });
	}



}
