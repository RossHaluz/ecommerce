"use client";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomInputMask from "@/utils/phone-mask";
import { UA_PHONE_MASK } from "@/lib/format/ua-phone";
import { cn } from "@/lib/utils";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Dispatch, FC, SetStateAction, useState } from "react";
import { Button } from "../ui/button";
import { toast } from "react-toastify";
import { submitLead } from "@/features/leads/submit-lead";
import { NumberedStep } from "./numbered-step";
import { PhotoPicker } from "./photo-picker";
import { VIN_LENGTH, buildVinFormSchema, type VinFormValues } from "./vin-form-schema";

interface SearchVinFormProps {
  setIsSuccess: Dispatch<SetStateAction<boolean>>;
}

const fieldClass = (invalid: boolean) =>
  cn(
    "py-3 lg:py-2 px-[15px] bg-[#FFFDFD] outline-none text-[#484848] text-base lg:font-semibold border border-solid rounded-[5px]",
    invalid ? "border-red-500" : "border-[#484848]"
  );

const SearchVinForm: FC<SearchVinFormProps> = ({ setIsSuccess }) => {
  const t = useTranslations("vin");
  const tPhone = useTranslations("orderOneClick");
  const tCommon = useTranslations("common");
  const formSchema = buildVinFormSchema({ vinLength: t("vinRequired"), vinOrParts: t("vinOrParts"), phoneInvalid: tPhone("phoneInvalid") });
  const form = useForm<VinFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { vinCode: "", phone: "", desc: "" },
  });
  const [selectFiles, setSelectFiles] = useState<File[]>([]);

  const onSubmit = async (values: VinFormValues) => {
    try {
      await submitLead({ ...values, files: selectFiles }, "vin");
      setIsSuccess(true);
    } catch {
      toast.error(tCommon("somethingWentWrong"));
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <NumberedStep n={1}>
          <FormField
            name="vinCode"
            render={({ field, fieldState }) => (
              <FormItem className="flex flex-col gap-1 w-full">
                <FormLabel>{t("vinLabel")}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t("vinPlaceholder")}
                    autoCapitalize="characters"
                    spellCheck={false}
                    {...field}
                    className={fieldClass(fieldState.invalid)}
                    onChange={(e) => field.onChange(e.target.value.toUpperCase().slice(0, VIN_LENGTH))}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
        </NumberedStep>

        <NumberedStep n={2}>
          <FormField
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem className="flex flex-col gap-1 w-full">
                <FormLabel>
                  {t("phoneLabel")}
                  <span className="text-red-600">*</span>
                </FormLabel>
                <FormControl>
                  <CustomInputMask
                    mask={UA_PHONE_MASK}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder={tPhone("phonePlaceholder")}
                    {...field}
                    className={fieldClass(fieldState.invalid)}
                  />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
        </NumberedStep>

        <NumberedStep n={3}>
          <FormField
            name="desc"
            render={({ field, fieldState }) => (
              <FormItem className="flex flex-col gap-1 w-full">
                <FormLabel>{t("partsLabel")}</FormLabel>
                <FormControl>
                  <Textarea placeholder={t("partsPlaceholder")} {...field} className={fieldClass(fieldState.invalid)} />
                </FormControl>
                <FormMessage className="text-red-500" />
              </FormItem>
            )}
          />
        </NumberedStep>

        <PhotoPicker files={selectFiles} onChange={setSelectFiles} />
        <Button type="submit" className="max-w-max" disabled={form.formState.isSubmitting}>
          {t("submit")}
        </Button>
      </form>
    </Form>
  );
};

export default SearchVinForm;
