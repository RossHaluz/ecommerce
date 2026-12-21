'use client'
import { FC, useMemo } from "react"
import { useForm } from "react-hook-form"
import { useTranslations } from "next-intl"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "react-toastify"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import CustomInputMask from "@/utils/phone-mask"
import { UA_PHONE_MASK } from "@/lib/format/ua-phone"
import { cn } from "@/lib/utils"
import { submitLead } from "@/features/leads/submit-lead"
import { buildCallMeSchema, type CallMeValues } from "./call-me-schema"

interface CallMeFormProps {
  onSuccess: () => void
}

const FIELD_CLASS =
  "py-3 lg:py-2 px-[15px] bg-[#FFFDFD] text-[#484848] text-sm lg:text-base lg:font-semibold border border-solid rounded-[5px]";

const CallMeForm: FC<CallMeFormProps> = ({ onSuccess }) => {
  const t = useTranslations("contact");
  const tPhone = useTranslations("orderOneClick");
  const tCommon = useTranslations("common");

  const schema = useMemo(
    () => buildCallMeSchema({ phoneRequired: tPhone("phoneRequired"), phoneInvalid: tPhone("phoneInvalid") }),
    [tPhone]
  );

  const form = useForm<CallMeValues>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "", name: "" },
  });

  const onSubmit = async (values: CallMeValues) => {
    try {
      await submitLead(values, "call_me");
      onSuccess();
    } catch {
      toast.error(tCommon("somethingWentWrong"));
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <FormField
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem className="flex flex-col gap-2">
                <FormLabel>
                  {t("callMePhoneLabel")} <span className="text-red-600">*</span>
                </FormLabel>
                <FormControl>
                  <CustomInputMask
                    mask={UA_PHONE_MASK}
                    placeholder={UA_PHONE_MASK}
                    {...field}
                    className={cn(FIELD_CLASS, fieldState.invalid ? "border-red-500" : "border-[#484848]")}
                  />
                </FormControl>
                <FormMessage className="text-red-500 text-sm" />
              </FormItem>
            )}
          />

          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("callMeNameLabel")}</FormLabel>
                <FormControl>
                  <Input {...field} className={cn(FIELD_CLASS, "border-[#484848]")} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {t("callMeSubmit")}
        </Button>
      </form>
    </Form>
  );
};

export default CallMeForm
