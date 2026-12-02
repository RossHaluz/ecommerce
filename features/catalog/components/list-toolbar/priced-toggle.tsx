interface PricedToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** Справжній checkbox з label: велика зона дотику, як у radio-групах поруч. */
export const PricedToggle = ({ label, checked, onChange }: PricedToggleProps) => (
  <label className="flex h-12 cursor-pointer items-center gap-3 text-base text-[#2E2E2E]">
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className="h-5 w-5 accent-[#C0092A]"
    />
    {label}
  </label>
);
