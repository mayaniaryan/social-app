import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export function userIdFromRequest(req: {
  headers: { authorization?: string };
  query?: Record<string, string | undefined>;
}): string {
  const auth = req.headers.authorization;
  if (auth?.startsWith("Bearer ")) {
    try {
      const token = auth.slice(7);
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8")) as {
        sub?: string;
      };
      if (payload.sub) return payload.sub;
    } catch {
      /* fall through */
    }
  }
  const fromQuery = req.query?.userId ?? req.query?.me;
  return typeof fromQuery === "string" && fromQuery.length > 0 ? fromQuery : "seed-user";
}

export const CurrentUserId = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return userIdFromRequest(req);
});
