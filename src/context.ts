import { z } from "zod";
import type { Request } from "express";

export const RequestContextSchema = z.object({
  orgId: z.string().min(1),
  userId: z.string().min(1),
  role: z.string().min(1).default("user"),
  projectId: z.string().min(1)
});

export type RequestContext = z.infer<typeof RequestContextSchema>;

/**
 * v1: Kontext kommt über Headers:
 *  x-org-id, x-user-id, x-user-role, x-project-id
 * Später: JWT -> orgId/userId/role/projectId server-side.
 */
export function getCtx(req: Request): RequestContext {
  const raw = {
    orgId: req.header("x-org-id") ?? "org-001",
    userId: req.header("x-user-id") ?? "user-admin-001",
    role: req.header("x-user-role") ?? "admin",
    projectId: req.header("x-project-id") ?? "proj-001"
  };
  return RequestContextSchema.parse(raw);
}

export function requireAdmin(ctx: RequestContext) {
  if (ctx.role !== "admin") {
    const err: any = new Error("Admin required");
    err.status = 403;
    throw err;
  }
}
