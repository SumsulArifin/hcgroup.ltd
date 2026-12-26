import { NextResponse } from "next/server";
import { deliverSubmission } from "@/lib/submissions";

const MAX_RESUME_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(form.get("name") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const position = String(form.get("position") ?? "").trim();
  const about = String(form.get("about") ?? "").trim();
  const resume = form.get("resume");

  const issues: Record<string, string> = {};
  if (name.length < 2) issues.name = "Please enter your full name.";
  if (phone.length < 6) issues.phone = "Please enter a valid phone number.";
  if (!position) issues.position = "Please select a position.";

  if (resume instanceof File && resume.size > 0) {
    if (resume.size > MAX_RESUME_BYTES) {
      issues.resume = "Résumé must be 10 MB or smaller.";
    } else if (!/\.(pdf|docx?)$/i.test(resume.name)) {
      issues.resume = "Please upload a PDF or Word document.";
    }
  }

  if (Object.keys(issues).length > 0) {
    return NextResponse.json({ error: "Validation failed.", issues }, { status: 422 });
  }

  try {
    const result = await deliverSubmission("career", {
      name,
      phone,
      email,
      position,
      about,
      resume:
        resume instanceof File && resume.size > 0
          ? { filename: resume.name, size: resume.size, type: resume.type }
          : null,
    });
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json(
      { error: "Could not submit the application." },
      { status: 502 },
    );
  }
}
