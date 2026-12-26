"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { FormStatus } from "@/components/ui/form-status";
import { cooperationSchema, type CooperationValues } from "@/lib/validations";
import { cooperationChannels } from "@/data/cooperation";
import { company } from "@/data/company";

export function CooperationForm() {
  const [state, setState] = React.useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CooperationValues>({
    resolver: zodResolver(cooperationSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      channel: cooperationChannels[0].name,
      message: "",
    },
  });

  async function onSubmit(values: CooperationValues) {
    try {
      const res = await fetch("/api/cooperation", {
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
          title="Your proposal has been received."
          description="The Group's investment and cooperation desk will be in touch shortly."
        />
        <Button variant="outline" onClick={() => setState("idle")}>
          Submit another proposal
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {state === "error" && (
        <FormStatus
          status="error"
          title="Your proposal could not be sent."
          description={`Please try again, or email ${company.contact.email} directly.`}
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="coop-name" required error={errors.name?.message}>
          <Input
            id="coop-name"
            autoComplete="name"
            placeholder="Your full name"
            invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

        <Field label="Company" htmlFor="coop-company" error={errors.company?.message}>
          <Input
            id="coop-company"
            autoComplete="organization"
            placeholder="Company or organisation"
            invalid={!!errors.company}
            {...register("company")}
          />
        </Field>

        <Field label="Email" htmlFor="coop-email" required error={errors.email?.message}>
          <Input
            id="coop-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field label="Phone" htmlFor="coop-phone" error={errors.phone?.message}>
          <Input
            id="coop-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+880 ..."
            invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        label="Cooperation channel"
        htmlFor="coop-channel"
        required
        error={errors.channel?.message}
      >
        <Select id="coop-channel" invalid={!!errors.channel} {...register("channel")}>
          {cooperationChannels.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </Select>
      </Field>

      <Field label="Proposal" htmlFor="coop-message" required error={errors.message?.message}>
        <Textarea
          id="coop-message"
          rows={6}
          placeholder="Describe your cooperation proposal, scale and timeline."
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
            Submit proposal
          </>
        )}
      </Button>
    </form>
  );
}
