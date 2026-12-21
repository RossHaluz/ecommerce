"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CallMeForm from "./call-me-form";

const CallMeDialogContent = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const t = useTranslations("contact");

  return (
    <DialogContent className="bg-white">
      <div className="flex flex-col gap-3">
        <DialogHeader className="flex flex-col gap-3">
          <DialogTitle className="font-bold">
            {isSuccess ? t("callMeDialogThanks") : t("callMe")}
          </DialogTitle>
          <DialogDescription>
            {isSuccess ? t("callMeDialogSuccessDescription") : t("callMeDialogDescription")}
          </DialogDescription>
        </DialogHeader>
        {!isSuccess && <CallMeForm onSuccess={() => setIsSuccess(true)} />}
      </div>
    </DialogContent>
  );
};

export default CallMeDialogContent;
