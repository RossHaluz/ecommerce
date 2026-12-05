import { z } from "zod";
import { UA_PHONE_PATTERN } from "@/lib/format/ua-phone";

export const VIN_LENGTH = 17;
const MIN_PARTS_TEXT = 3;

interface VinFormMessages {
  vinLength: string;
  vinOrParts: string;
  phoneInvalid: string;
}

/**
 * VIN — бажаний, але не обов'язковий: хто знає назву чи OE-номер деталі, а VIN під рукою не має,
 * раніше просто йшов. Досить чогось одного, щоб менеджер мав з чим працювати.
 */
export const buildVinFormSchema = (messages: VinFormMessages) =>
  z
    .object({
      vinCode: z.string().refine((vin) => vin === "" || vin.length === VIN_LENGTH, messages.vinLength),
      phone: z.string().regex(UA_PHONE_PATTERN, messages.phoneInvalid),
      desc: z.string().optional(),
    })
    .refine((form) => form.vinCode !== "" || (form.desc ?? "").trim().length >= MIN_PARTS_TEXT, {
      message: messages.vinOrParts,
      path: ["desc"],
    });

export type VinFormValues = z.infer<ReturnType<typeof buildVinFormSchema>>;
