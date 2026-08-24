"use client";

import * as React from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { company } from "@/config/company";

interface ContactFormState {
  status: "idle" | "loading" | "success" | "error";
  message?: string;
}

export function ContactForm() {
  const [state, setState] = React.useState<ContactFormState>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: if filled, silently succeed (bot)
    if (fd.get("company_website")) {
      setState({ status: "success", message: "Thanks — we'll be in touch." });
      form.reset();
      return;
    }

    setState({ status: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          businessName: fd.get("business_name"),
          email: fd.get("email"),
          subject: fd.get("subject"),
          message: fd.get("message"),
          // honeypot
          companyWebsite: fd.get("company_website"),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setState({
          status: "error",
          message: data?.error || "Something went wrong. Please try again.",
        });
        toast.error(data?.error || "Failed to send message.");
        return;
      }

      setState({
        status: "success",
        message: data?.message || "Thanks — your message has been received.",
      });
      toast.success("Message sent. We'll be in touch shortly.");
      form.reset();
    } catch {
      setState({
        status: "error",
        message: "Network error. Please try again or call us directly.",
      });
      toast.error("Network error. Please try again.");
    }
  }

  if (state.status === "success") {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-emerald-400" />
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          Message received
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{state.message}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Need to speak with us now? Call{" "}
          <a href={`tel:${company.telephoneHref}`} className="text-primary hover:underline">
            {company.telephoneDisplay}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setState({ status: "idle" })}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot — visually hidden, must remain empty */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required>
          <Input id="name" name="name" required maxLength={120} autoComplete="name" />
        </Field>
        <Field label="Business name" htmlFor="business_name">
          <Input
            id="business_name"
            name="business_name"
            maxLength={200}
            autoComplete="organization"
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="email" required>
          <Input
            id="email"
            name="email"
            type="email"
            required
            maxLength={320}
            autoComplete="email"
          />
        </Field>
        <Field label="Subject" htmlFor="subject" required>
          <Input id="subject" name="subject" required maxLength={200} />
        </Field>
      </div>

      <Field label="Message" htmlFor="message" required>
        <Textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
        />
      </Field>

      {state.status === "error" && (
        <div className="flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          We typically respond within one business day.
        </p>
        <Button
          type="submit"
          disabled={state.status === "loading"}
          className="w-full sm:w-auto"
        >
          {state.status === "loading" && <Loader2 className="size-4 animate-spin" />}
          Send message
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="ml-0.5 text-primary">*</span>}
      </Label>
      {children}
    </div>
  );
}
