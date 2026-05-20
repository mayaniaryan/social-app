import { IsIn, IsString, MaxLength } from "class-validator";

export class CreatePostDto {
  @IsString()
  @MaxLength(1000)
  caption!: string;

  @IsString()
  mediaUrl!: string;

  @IsIn(["PUBLIC", "FOLLOWERS", "FRIENDS"])
  visibility!: "PUBLIC" | "FOLLOWERS" | "FRIENDS";
}
