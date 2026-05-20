import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { RedisService } from "../realtime/redis.service";

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService
  ) {}

  async create(userId: string, type: string, body: string) {
    const notification = await this.prisma.notification.create({
      data: { userId, type, body }
    });
    await this.redis.publisher.publish("notification:new", JSON.stringify(notification));
    return notification;
  }

  list(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 50
    });
  }
}
