import { z } from "zod";

export const notificationsSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    at: z.iso.datetime(),
    isError: z.boolean(),
    isRead: z.boolean(),
  }),
);

export type Notification = z.output<typeof notificationsSchema>[number];
