import { Controller, Headers, Param, Post, Query } from "@nestjs/common";
import { userIdFromRequest } from "../../common/user-id";
import { SocialService } from "./social.service";

@Controller("social")
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  private me(authorization?: string, queryMe?: string) {
    return userIdFromRequest({ headers: { authorization }, query: { me: queryMe } });
  }

  @Post("follow/:userId")
  follow(
    @Headers("authorization") authorization: string | undefined,
    @Param("userId") userId: string,
    @Query("me") me?: string
  ) {
    return this.socialService.follow(this.me(authorization, me), userId);
  }

  @Post("friend-request/:userId")
  friendRequest(
    @Headers("authorization") authorization: string | undefined,
    @Param("userId") userId: string,
    @Query("me") me?: string
  ) {
    return this.socialService.sendFriendRequest(this.me(authorization, me), userId);
  }
}
