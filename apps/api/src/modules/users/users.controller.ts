import { Body, Controller, Get, Param, Patch } from "@nestjs/common";
import { UsersService } from "./users.service";
import { UpdateProfileDto } from "./dto";

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(":userId")
  getProfile(@Param("userId") userId: string) {
    return this.usersService.getProfile(userId);
  }

  @Patch(":userId/profile")
  updateProfile(@Param("userId") userId: string, @Body() body: UpdateProfileDto) {
    return this.usersService.updateProfile(userId, body);
  }
}
