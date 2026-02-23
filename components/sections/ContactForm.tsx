"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { trackEvent } from "@/lib/analytics/events";
import { TurnstileWidget } from "@/components/sections/TurnstileWidget";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  phone: z.string().min(8, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal("")),
  message: z.string().min(10, "Please add a short message.").max(1000, "Message too long."),
  consent: z.boolean().refine((value) => value, "Consent is required."),
  website: z.string().max(0).optional().or(z.literal("")),
  turnstileToken: z.string().optional().or(z.literal(""))
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      message: "",
      consent: false,
      website: "",
      turnstileToken: ""
    }
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setApiError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "Unable to send enquiry. Please call us directly.");
      }

      trackEvent("submit_contact_form", {
        page_path: pathname,
        slug: "contact",
        cta_position: "contact-form"
      });

      router.push("/thank-you");
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Unexpected error.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="premium-card p-6 md:p-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid gap-5 md:grid-cols-2">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Your full name" autoComplete="name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone *</FormLabel>
                  <FormControl>
                    <Input placeholder="07..." autoComplete="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email (optional)</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@example.com" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message *</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us your treatment goal and preferred contact method."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="consent"
            render={({ field }) => (
              <FormItem>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(Boolean(checked))} />
                  </FormControl>
                  <span>I agree to be contacted regarding my enquiry.</span>
                </label>
                <FormMessage />
              </FormItem>
            )}
          />

          {apiError ? <p className="text-sm text-destructive">{apiError}</p> : null}

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem className="hidden" aria-hidden="true">
                <FormLabel>Website</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    tabIndex={-1}
                    placeholder="Leave this empty"
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <TurnstileWidget
            onTokenChange={(token) => {
              form.setValue("turnstileToken", token, {
                shouldDirty: true
              });
            }}
          />

          <FormField
            control={form.control}
            name="turnstileToken"
            render={({ field }) => (
              <FormItem className="hidden" aria-hidden="true">
                <FormControl>
                  <Input tabIndex={-1} autoComplete="off" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <Button disabled={isLoading} type="submit" className="w-full md:w-auto">
            {isLoading ? "Sending enquiry..." : "Send enquiry"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
