import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RedisService } from "../realtime/redis.service";

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService
  ) {}

  async sendMessage(fromUserId: string, toUserId: string, body: string) {
    const conversation = await this.prisma.conversation.upsert({
      where: { key: [fromUserId, toUserId].sort().join(":") },
      update: {},
      create: { key: [fromUserId, toUserId].sort().join(":") }
    });
    const message = await this.prisma.message.create({
      data: { conversationId: conversation.id, fromUserId, body }
    });
    await this.redis.publisher.publish("chat:new", JSON.stringify(message));
    return message;
  }
}
