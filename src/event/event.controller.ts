import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto, FilterEventsDto, UpdateEventDto } from './dto';
import { CurrentUser } from '@common/decorators';
import * as interfaces from '@auth/interfaces';
import { Event } from '@prisma/client';

@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) { }


  @Post()
  async create(@Body() dto: CreateEventDto, @CurrentUser() user: interfaces.JwtPayload): Promise<Event> {
    return this.eventService.create(dto, user);
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.eventService.findOneEvent(id, user);
  }
  @Get()
  async findAllEvents(@CurrentUser() user: interfaces.JwtPayload, @Query() query: FilterEventsDto) {
    return this.eventService.findAllEvents(user, query);
  }
  @Patch(':id')
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEventDto, @CurrentUser() user: interfaces.JwtPayload,) {
    return this.eventService.update(id, dto, user);
  }
  @Delete(':id')
  async remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: interfaces.JwtPayload) {
    return this.eventService.remove(id, user);
  }
}


