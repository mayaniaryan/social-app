import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePostDto } from "./dto";

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  create(authorId: string, input: CreatePostDto) {
    return this.prisma.post.create({
      data: { authorId, ...input }
    });
  }

  async getFeed(userId: string, cursor?: string) {
    const follows = await this.prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true }
    });
    const ids = [userId, ...follows.map((f: { followingId: string }) => f.followingId)];
    return this.prisma.post.findMany({
      where: { authorId: { in: ids } },
      orderBy: { createdAt: "desc" },
      take: 20,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {})
    });
  }

  likePost(userId: string, postId: string) {
    return this.prisma.like.upsert({
      where: { userId_postId: { userId, postId } },
      update: {},
      create: { userId, postId }
    });
  }

  comment(userId: string, postId: string, body: string) {
    return this.prisma.comment.create({
      data: { userId, postId, body }
    });
  }
}
