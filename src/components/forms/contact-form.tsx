"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { FormStatus } from "@/components/ui/form-status";
import { contactSchema, type ContactValues } from "@/lib/validations";
import { enquiryTypes } from "@/data/contact";
import { company } from "@/data/company";

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const [state, setState] = React.useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      enquiryType: enquiryTypes[0],
      subject: defaultSubject ?? "",
      message: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      reset();
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="space-y-6">
        <FormStatus
          status="success"
          title="Thank you — your enquiry has been received."
          description={`A member of the Group will respond to you shortly. For urgent matters, call ${company.contact.phone}.`}
        />
        <Button variant="outline" onClick={() => setState("idle")}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {state === "error" && (
        <FormStatus
          status="error"
          title="Your message could not be sent."
          description={`Please try again, or email us directly at ${company.contact.email}.`}
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your full name"
            invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

        <Field label="Email" htmlFor="email" required error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+880 ..."
            invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>

        <Field label="Enquiry type" htmlFor="enquiryType" error={errors.enquiryType?.message}>
          <Select id="enquiryType" invalid={!!errors.enquiryType} {...register("enquiryType")}>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Subject" htmlFor="subject" error={errors.subject?.message}>
        <Input
          id="subject"
          placeholder="What is your enquiry about?"
          invalid={!!errors.subject}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" htmlFor="message" required error={errors.message?.message}>
        <Textarea
          id="message"
          rows={6}
          placeholder="Tell us about your requirements, volumes or timeline."
          invalid={!!errors.message}
          {...register("message")}
        />
      </Field>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" />
            Send message
          </>
        )}
      </Button>

      <p className="text-xs leading-relaxed text-ink-faint">
        By sending this form you agree to be contacted by {company.name} about your
        enquiry.
      </p>
    </form>
  );
}
