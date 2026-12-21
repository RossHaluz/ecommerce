import { forwardRef, type ComponentProps, type ComponentType } from "react";
import InputMask from "react-input-mask";
import { fitTypedPhone } from "@/lib/format/ua-phone";

type MaskState = { value: string; selection: { start: number; end: number } | null };
type MaskChange = (next: MaskState, previous: MaskState, entered: string | null, options: { mask: string }) => MaskState;

// Встановлено react-input-mask 2, а @types описують 3, де цей хук перейменовано: без цього TypeScript його не пропускає.
const InputMaskV2 = InputMask as unknown as ComponentType<ComponentProps<typeof InputMask> & { beforeMaskedValueChange: MaskChange }>;

const keepNationalNumber: MaskChange = (next, _previous, entered, { mask }) => {
  const value = fitTypedPhone(mask, next.value, entered);
  return value === next.value ? next : { value, selection: { start: value.length, end: value.length } };
};

const CustomInputMask = forwardRef<HTMLInputElement, ComponentProps<typeof InputMask>>((props, ref) => (
  // maskChar={null}: із шаблоном «___» дотик посередині ставив курсор у кінець, і цифри не вводились.
  <InputMaskV2 maskChar={null} {...props} beforeMaskedValueChange={keepNationalNumber} inputRef={ref} />
));
CustomInputMask.displayName = "CustomInputMask";

export default CustomInputMask;
