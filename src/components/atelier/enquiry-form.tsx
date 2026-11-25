import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  budgetOptions,
  enquiryServiceOptions,
  propertyTypes,
} from "@/data/atelier-content";
import { enquirySchema } from "@/lib/enquiry";

type EnquiryDraft = {
  fullName: string;
  phone: string;
  email: string;
  propertyType: string;
  projectLocation: string;
  budget: string;
  services: string[];
  message: string;
};

type EnquiryFormProps = { tone?: "light" | "dark" };

const initialValues: EnquiryDraft = {
  fullName: "",
  phone: "",
  email: "",
  propertyType: "",
  projectLocation: "",
  budget: "",
  services: [],
  message: "",
};

export function EnquiryForm({ tone = "light" }: EnquiryFormProps) {
  const [values, setValues] = useState<EnquiryDraft>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const dark = tone === "dark";
  const fieldBorder = dark ? "border-background/30" : "border-border";
  const fieldText = dark ? "text-background placeholder:text-background/55" : "text-foreground";
  const fieldFocus = "focus-visible:ring-bronze";
  const fieldId = (field: string) => `enquiry-${field}`;
  const hasError = (field: string) => Boolean(errors[field]);

  function updateField(field: keyof EnquiryDraft, value: string | string[]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = enquirySchema.safeParse(values);

    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      const firstError = Object.keys(nextErrors)[0];
      if (firstError) document.getElementById(fieldId(firstError))?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function fieldError(name: keyof EnquiryDraft) {
    return errors[name] ? (
      <p id={fieldId(`${name}-error`)} role="alert" className="mt-2 text-sm text-destructive">
        {errors[name]}
      </p>
    ) : null;
  }

  function handleServiceChange(service: string, checked: boolean | "indeterminate") {
    const selected = new Set(values.services);
    if (checked === true) selected.add(service);
    else selected.delete(service);
    updateField("services", Array.from(selected));
  }

  const labelClass = dark ? "text-background/85" : "text-foreground";

  if (submitted) {
    return (
      <div role="status" className="border border-border/70 bg-background px-6 py-10 text-foreground sm:px-10">
        <span className="grid size-11 place-items-center rounded-full bg-secondary text-foreground">
          <Check aria-hidden="true" size={20} />
        </span>
        <h3 className="mt-6 font-display text-3xl">Thank you for sharing your project.</h3>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
          This portfolio form is a demonstration only. Your details have not been sent or saved.
        </p>
        <Button
          type="button"
          variant="link"
          className="mt-5 h-auto rounded-none px-0 text-foreground"
          onClick={() => {
            setSubmitted(false);
            setValues(initialValues);
          }}
        >
          Send another enquiry <ArrowRight aria-hidden="true" size={16} />
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-x-7 gap-y-6 md:grid-cols-2">
      <div>
        <Label htmlFor={fieldId("fullName")} className={labelClass}>
          Full name <span aria-hidden="true">*</span>
        </Label>
        <Input
          id={fieldId("fullName")}
          autoComplete="name"
          required
          maxLength={100}
          value={values.fullName}
          aria-invalid={hasError("fullName")}
          aria-describedby={hasError("fullName") ? fieldId("fullName-error") : undefined}
          onChange={(event) => updateField("fullName", event.target.value)}
          className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
        />
        {fieldError("fullName")}
      </div>

      <div>
        <Label htmlFor={fieldId("phone")} className={labelClass}>
          Phone number <span aria-hidden="true">*</span>
        </Label>
        <Input
          id={fieldId("phone")}
          type="tel"
          autoComplete="tel"
          required
          maxLength={24}
          value={values.phone}
          aria-invalid={hasError("phone")}
          aria-describedby={hasError("phone") ? fieldId("phone-error") : undefined}
          onChange={(event) => updateField("phone", event.target.value)}
          className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
        />
        {fieldError("phone")}
      </div>

      <div>
        <Label htmlFor={fieldId("email")} className={labelClass}>
          Email address <span aria-hidden="true">*</span>
        </Label>
        <Input
          id={fieldId("email")}
          type="email"
          autoComplete="email"
          required
          maxLength={255}
          value={values.email}
          aria-invalid={hasError("email")}
          aria-describedby={hasError("email") ? fieldId("email-error") : undefined}
          onChange={(event) => updateField("email", event.target.value)}
          className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
        />
        {fieldError("email")}
      </div>

      <div>
        <Label htmlFor={fieldId("propertyType")} className={labelClass}>
          Property type <span aria-hidden="true">*</span>
        </Label>
        <Select
          value={values.propertyType}
          onValueChange={(value) => updateField("propertyType", value)}
          required
        >
          <SelectTrigger
            id={fieldId("propertyType")}
            aria-invalid={hasError("propertyType")}
            aria-describedby={hasError("propertyType") ? fieldId("propertyType-error") : undefined}
            className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
          >
            <SelectValue placeholder="Select a property type" />
          </SelectTrigger>
          <SelectContent>
            {propertyTypes.map((propertyType) => (
              <SelectItem key={propertyType} value={propertyType}>
                {propertyType}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fieldError("propertyType")}
      </div>

      <div>
        <Label htmlFor={fieldId("projectLocation")} className={labelClass}>
          Project location <span aria-hidden="true">*</span>
        </Label>
        <Input
          id={fieldId("projectLocation")}
          autoComplete="address-level2"
          required
          maxLength={120}
          value={values.projectLocation}
          aria-invalid={hasError("projectLocation")}
          aria-describedby={hasError("projectLocation") ? fieldId("projectLocation-error") : undefined}
          onChange={(event) => updateField("projectLocation", event.target.value)}
          className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
        />
        {fieldError("projectLocation")}
      </div>

      <div>
        <Label htmlFor={fieldId("budget")} className={labelClass}>
          Approximate budget <span aria-hidden="true">*</span>
        </Label>
        <Select value={values.budget} onValueChange={(value) => updateField("budget", value)} required>
          <SelectTrigger
            id={fieldId("budget")}
            aria-invalid={hasError("budget")}
            aria-describedby={hasError("budget") ? fieldId("budget-error") : undefined}
            className={`mt-2 h-12 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
          >
            <SelectValue placeholder="Choose a budget range" />
          </SelectTrigger>
          <SelectContent>
            {budgetOptions.map((budget) => (
              <SelectItem key={budget} value={budget}>
                {budget}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {fieldError("budget")}
      </div>

      <fieldset
        id={fieldId("services")}
        className="md:col-span-2"
        aria-describedby={hasError("services") ? fieldId("services-error") : undefined}
      >
        <legend className={`text-sm font-medium ${labelClass}`}>
          Services required <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {enquiryServiceOptions.map((service, index) => {
            const id = fieldId(`service-${index}`);
            return (
              <div key={service} className="flex items-start gap-3">
                <Checkbox
                  id={id}
                  checked={values.services.includes(service)}
                  onCheckedChange={(checked) => handleServiceChange(service, checked)}
                  className="mt-0.5 border-background/50"
                />
                <Label htmlFor={id} className="cursor-pointer text-sm leading-5 text-background/80">
                  {service}
                </Label>
              </div>
            );
          })}
        </div>
        {fieldError("services")}
      </fieldset>

      <div className="md:col-span-2">
        <Label htmlFor={fieldId("message")} className={labelClass}>
          Tell us about your space <span aria-hidden="true">*</span>
        </Label>
        <Textarea
          id={fieldId("message")}
          required
          maxLength={1200}
          rows={5}
          value={values.message}
          aria-invalid={hasError("message")}
          aria-describedby={hasError("message") ? fieldId("message-error") : undefined}
          onChange={(event) => updateField("message", event.target.value)}
          className={`mt-2 min-h-32 rounded-none bg-transparent ${fieldBorder} ${fieldText} ${fieldFocus}`}
        />
        {fieldError("message")}
      </div>

      <div className="md:col-span-2">
        <Button
          type="submit"
          size="lg"
          className="h-12 rounded-none bg-background px-6 text-foreground shadow-none hover:bg-background/90"
        >
          Request a Consultation <ArrowRight aria-hidden="true" size={17} />
        </Button>
        <p className="mt-4 max-w-2xl text-xs leading-5 text-background/60">
          Demonstration form only. Your details are not sent or saved.
        </p>
      </div>
    </form>
  );
}