import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ModerationService {
  constructor(private readonly prisma: PrismaService) {}

  report(reporterId: string, entityType: string, entityId: string, reason: string) {
    return this.prisma.report.create({
      data: { reporterId, entityType, entityId, reason }
    });
  }

  block(blockerId: string, blockedId: string) {
    return this.prisma.block.upsert({
      where: { blockerId_blockedId: { blockerId, blockedId } },
      update: {},
      create: { blockerId, blockedId }
    });
  }

  mute(muterId: string, mutedId: string) {
    return this.prisma.mute.upsert({
      where: { muterId_mutedId: { muterId, mutedId } },
      update: {},
      create: { muterId, mutedId }
    });
  }

  listReports() {
    return this.prisma.report.findMany({
      orderBy: { createdAt: "desc" },
      take: 200
    });
  }
}
