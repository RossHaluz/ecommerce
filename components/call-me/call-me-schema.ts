import { z } from "zod";
import { UA_PHONE_PATTERN } from "@/lib/format/ua-phone";

interface CallMeMessages {
  phoneRequired: string;
  phoneInvalid: string;
}

export const buildCallMeSchema = (messages: CallMeMessages) =>
  z.object({
    phone: z.string().min(1, messages.phoneRequired).regex(UA_PHONE_PATTERN, messages.phoneInvalid),
    name: z.string().optional(),
  });

export type CallMeValues = z.infer<ReturnType<typeof buildCallMeSchema>>;
