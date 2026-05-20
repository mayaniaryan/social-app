import { Controller, Get, Headers, Query } from "@nestjs/common";
import { userIdFromRequest } from "../../common/user-id";
import { NotificationsService } from "./notifications.service";

@Controller("notifications")
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get()
  list(@Headers("authorization") authorization: string | undefined, @Query("userId") userId?: string) {
    return this.notifications.list(userIdFromRequest({ headers: { authorization }, query: { userId } }));
  }
}
