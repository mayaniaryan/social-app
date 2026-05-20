import { Body, Controller, Get, Headers, Param, Post, Query } from "@nestjs/common";
import { userIdFromRequest } from "../../common/user-id";
import { CreatePostDto } from "./dto";
import { PostsService } from "./posts.service";

@Controller()
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  private uid(authorization?: string, userId?: string) {
    return userIdFromRequest({ headers: { authorization }, query: { userId } });
  }

  @Post("posts")
  create(@Headers("authorization") authorization: string | undefined, @Body() body: CreatePostDto) {
    return this.postsService.create(this.uid(authorization), body);
  }

  @Get("feed")
  feed(
    @Headers("authorization") authorization: string | undefined,
    @Query("userId") userId?: string,
    @Query("cursor") cursor?: string
  ) {
    return this.postsService.getFeed(this.uid(authorization, userId), cursor);
  }

  @Post("posts/:postId/likes")
  like(
    @Headers("authorization") authorization: string | undefined,
    @Param("postId") postId: string,
    @Query("userId") userId?: string
  ) {
    return this.postsService.likePost(this.uid(authorization, userId), postId);
  }

  @Post("posts/:postId/comments")
  comment(
    @Headers("authorization") authorization: string | undefined,
    @Param("postId") postId: string,
    @Query("userId") userId?: string,
    @Body("body") body = ""
  ) {
    return this.postsService.comment(this.uid(authorization, userId), postId, body);
  }
}
