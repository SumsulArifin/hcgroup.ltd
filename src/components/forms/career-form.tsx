"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FileInput, Input, Select, Textarea } from "@/components/ui/field";
import { FormStatus } from "@/components/ui/form-status";
import { careerSchema, type CareerValues } from "@/lib/validations";
import { applicationPositions } from "@/data/careers";
import { company } from "@/data/company";

export function CareerForm() {
  const [state, setState] = React.useState<"idle" | "success" | "error">("idle");
  const [fileName, setFileName] = React.useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: { name: "", phone: "", email: "", position: "", about: "" },
  });

  const resumeField = register("resume");

  async function onSubmit(values: CareerValues) {
    try {
      const body = new FormData();
      body.append("name", values.name);
      body.append("phone", values.phone);
      body.append("email", values.email ?? "");
      body.append("position", values.position);
      body.append("about", values.about ?? "");
      const file = values.resume?.[0];
      if (file) body.append("resume", file);

      const res = await fetch("/api/careers", { method: "POST", body });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      setFileName("");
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
          title="Application received."
          description="Thank you for your interest in the Group. Shortlisted candidates will be contacted for interview."
        />
        <Button variant="outline" onClick={() => setState("idle")}>
          Submit another application
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {state === "error" && (
        <FormStatus
          status="error"
          title="Your application could not be submitted."
          description={`Please try again, or email your résumé to ${company.contact.email} with the position name in the subject line.`}
        />
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="cname" required error={errors.name?.message}>
          <Input
            id="cname"
            autoComplete="name"
            placeholder="Your full name"
            invalid={!!errors.name}
            {...register("name")}
          />
        </Field>

        <Field label="Phone number" htmlFor="cphone" required error={errors.phone?.message}>
          <Input
            id="cphone"
            type="tel"
            autoComplete="tel"
            placeholder="+880 ..."
            invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>

        <Field
          label="Email"
          htmlFor="cemail"
          hint="Optional"
          error={errors.email?.message}
        >
          <Input
            id="cemail"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            invalid={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field label="Position" htmlFor="cposition" required error={errors.position?.message}>
          <Select id="cposition" invalid={!!errors.position} {...register("position")}>
            <option value="">Select a position</option>
            {applicationPositions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="About you" htmlFor="cabout" error={errors.about?.message}>
        <Textarea
          id="cabout"
          rows={5}
          placeholder="Briefly describe your experience and why you would like to join the Group."
          invalid={!!errors.about}
          {...register("about")}
        />
      </Field>

      <Field
        label="Résumé"
        htmlFor="cresume"
        hint="PDF or Word, max 10 MB"
        error={errors.resume?.message as string | undefined}
      >
        <FileInput
          id="cresume"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          fileName={fileName}
          invalid={!!errors.resume}
          {...resumeField}
          onChange={(e) => {
            setFileName(e.target.files?.[0]?.name ?? "");
            void resumeField.onChange(e);
          }}
        />
      </Field>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" />
            Submit application
          </>
        )}
      </Button>
    </form>
  );
}
