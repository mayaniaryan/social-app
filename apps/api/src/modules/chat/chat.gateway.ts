import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import { OnModuleInit } from "@nestjs/common";
import { Server, Socket } from "socket.io";
import { RedisService } from "../realtime/redis.service";

@WebSocketGateway({ cors: true })
export class ChatGateway implements OnGatewayConnection, OnModuleInit {
  constructor(private readonly redis: RedisService) {}

  @WebSocketServer()
  server!: Server;

  handleConnection(client: Socket) {
    client.emit("connected", { ok: true });
  }

  async onModuleInit() {
    await this.redis.subscriber.subscribe("chat:new");
    this.redis.subscriber.on("message", (channel, message) => {
      if (channel === "chat:new") {
        this.server.emit("chat:new", JSON.parse(message));
      }
    });
  }

  @SubscribeMessage("chat:join")
  join(@ConnectedSocket() client: Socket, @MessageBody() roomId: string) {
    client.join(roomId);
    return { joined: roomId };
  }

  @SubscribeMessage("chat:send")
  send(@MessageBody() payload: { roomId: string; body: string }) {
    this.server.to(payload.roomId).emit("chat:new", payload);
    return { delivered: true };
  }
}
