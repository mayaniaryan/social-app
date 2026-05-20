import { Body, Controller, Headers, Post, Query } from "@nestjs/common";
import { userIdFromRequest } from "../../common/user-id";
import { ChatService } from "./chat.service";

@Controller("chat")
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("message")
  send(
    @Headers("authorization") authorization: string | undefined,
    @Query("me") me: string | undefined,
    @Body("toUserId") toUserId = "",
    @Body("body") body = ""
  ) {
    const from = userIdFromRequest({ headers: { authorization }, query: { me } });
    return this.chatService.sendMessage(from, toUserId, body);
  }
}
