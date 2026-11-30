"use client";

import type { EnquiryFormData, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/** White fields with a thin warm border and a line icon on the left; a bronze border and soft ring when focused */
const base =
  "peer w-full appearance-none rounded-md border border-[var(--color-border-strong)] bg-[var(--color-white)] pl-11 pr-4 font-sans text-[0.95rem] text-[var(--color-ink)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brass)] focus:shadow-[0_0_0_4px_var(--color-brass-ring)] lg:rounded-[0.5rem] lg:border-[0.0625rem] lg:pl-[3.9rem] lg:pr-[1.4rem] lg:text-[1.3rem] max-[374px]:pl-10 max-[374px]:pr-3 max-[374px]:text-[0.85rem]";
const field = `${base} h-12 lg:h-[3.9rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.1rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-brass-deep)] lg:left-[1.4rem] lg:size-[1.5rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  /** across the whole row, so a long name or e-mail address is not cut off */
  wide?: boolean;
};

const Field = ({ name, field: data, type = "text", autoComplete, wide = false }: FieldProps) => (
  <label className={`relative flex items-center ${wide ? "sm:col-span-2" : ""}`}>
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} strokeWidth={1.6} />
  </label>
);

/** The project enquiry form; dummy submit with a thank-you message in place of the button */
export const EnquiryForm = ({ data }: { data: EnquiryFormData }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-6 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-[1.6rem] lg:gap-[1rem]"
    >
      <Field name="name" field={fields.name} autoComplete="name" wide />
      <Field name="email" type="email" field={fields.email} autoComplete="email" wide />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />

      <label className="relative flex items-center">
        <span className="sr-only">{fields.service.placeholder}</span>
        <select name="service" required defaultValue="" className={`${field} pr-10 invalid:text-[var(--color-text-muted)] lg:pr-[4rem]`}>
          <option value="" disabled>
            {fields.service.placeholder}
          </option>
          {fields.service.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon name={fields.service.icon} className={iconClass} strokeWidth={1.6} />
        <Icon name="TbChevronDown" className="pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.5rem]" strokeWidth={2} />
      </label>

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={4} placeholder={fields.message.placeholder} className={`${base} h-32 resize-y py-3 lg:h-[6.4rem] lg:py-[1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-3.5 lg:top-[1.25rem]`} strokeWidth={1.6} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          titleNoName={data.successTitleNoName}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.5rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
              </>
            )}
          </button>
          <p className="text-center font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:text-left lg:text-[1.2rem]">{data.note}</p>
        </div>
      )}
    </form>
  );
};
