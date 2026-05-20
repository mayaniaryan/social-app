import { Body, Controller, Get, Headers, Post, Query } from "@nestjs/common";
import { userIdFromRequest } from "../../common/user-id";
import { ModerationService } from "./moderation.service";

@Controller("moderation")
export class ModerationController {
  constructor(private readonly moderation: ModerationService) {}

  private me(authorization?: string, queryMe?: string) {
    return userIdFromRequest({ headers: { authorization }, query: { me: queryMe } });
  }

  @Post("report")
  report(
    @Headers("authorization") authorization: string | undefined,
    @Query("me") me: string | undefined,
    @Body("entityType") entityType = "POST",
    @Body("entityId") entityId = "",
    @Body("reason") reason = ""
  ) {
    return this.moderation.report(this.me(authorization, me), entityType, entityId, reason);
  }

  @Post("block")
  block(
    @Headers("authorization") authorization: string | undefined,
    @Query("me") me: string | undefined,
    @Body("blockedId") blockedId = ""
  ) {
    return this.moderation.block(this.me(authorization, me), blockedId);
  }

  @Post("mute")
  mute(
    @Headers("authorization") authorization: string | undefined,
    @Query("me") me: string | undefined,
    @Body("mutedId") mutedId = ""
  ) {
    return this.moderation.mute(this.me(authorization, me), mutedId);
  }

  @Get("admin/reports")
  reports() {
    return this.moderation.listReports();
  }
}
