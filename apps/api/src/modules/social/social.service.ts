import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class SocialService {
  constructor(private readonly prisma: PrismaService) {}

  follow(followerId: string, followingId: string) {
    return this.prisma.follow.upsert({
      where: { followerId_followingId: { followerId, followingId } },
      update: {},
      create: { followerId, followingId }
    });
  }

  sendFriendRequest(fromUserId: string, toUserId: string) {
    return this.prisma.friendRequest.create({
      data: { fromUserId, toUserId, status: "PENDING" }
    });
  }
}
