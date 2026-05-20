export type UserDto = {
  id: string;
  username: string;
  email: string;
  bio?: string | null;
  avatarUrl?: string | null;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type PostDto = {
  id: string;
  authorId: string;
  caption: string;
  mediaUrl: string;
  visibility: "PUBLIC" | "FOLLOWERS" | "FRIENDS";
  createdAt: string;
  likes: number;
  comments: number;
};

export type NotificationDto = {
  id: string;
  userId: string;
  type: "LIKE" | "COMMENT" | "FOLLOW" | "MESSAGE" | "SYSTEM";
  body: string;
  isRead: boolean;
  createdAt: string;
};
