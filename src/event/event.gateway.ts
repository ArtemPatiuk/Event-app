// src/event/event.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true }) 
export class EventGateway {
	@WebSocketServer()
	server: Server;

	broadcastNewEvent(event: any) {
		this.server.emit('newEvent', event); 
	}
}
