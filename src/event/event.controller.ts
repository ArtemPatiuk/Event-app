import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto, FilterEventsDto, UpdateEventDto } from './dto';
import { CurrentUser } from '@common/decorators';
import * as interfaces from '@auth/interfaces';
import { Event } from '@prisma/client';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('Events')
@ApiBearerAuth()
@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) { }

  @ApiOperation({ summary: 'Створити подію' })
  @ApiResponse({ status: 201, description: 'Подія створена' })
  @Post()
  async create(@Body() dto: CreateEventDto, @CurrentUser() user: interfaces.JwtPayload): Promise<Event> {
    return this.eventService.create(dto, user);
  }

  @ApiOperation({ summary: 'Отримати подію по id' })
  @ApiResponse({ status: 200, description: 'Подія знайдена' })
  @ApiResponse({ status: 404, description: 'Подію не знайдено' })
  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.eventService.findOneEvent(id, user);
  }

  @ApiOperation({ summary: 'Отримати всі подій' })
  @ApiResponse({ status: 200, description: 'Список подій' })
  @Get()
  async findAllEvents(@CurrentUser() user: interfaces.JwtPayload, @Query() query: FilterEventsDto) {
    return this.eventService.findAllEvents(user, query);
  }

  @ApiOperation({ summary: 'Оновити подію' })
  @ApiResponse({ status: 200, description: 'Подія оновлена'})
  @ApiResponse({ status: 403, description: 'Доступ заборонено' })
  @Patch(':id')
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEventDto, @CurrentUser() user: interfaces.JwtPayload,) {
    return this.eventService.update(id, dto, user);
  }

  @ApiOperation({ summary: 'Видалити подію' })
  @ApiResponse({ status: 200, description: 'Подія видалена' })
  @ApiResponse({ status: 403, description: 'Доступ заборонено' })
  @Delete(':id')
  async remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.eventService.remove(id, user);
  }
}


