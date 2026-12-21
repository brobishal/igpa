"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eyebrow } from "./blocks";

const LISTS = [["monthly", "Monthly digest"], ["publications", "New publications"], ["events", "Events"]] as const;

export function Newsletter({ tone = "paper" }: { tone?: "paper" | "white" }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), lists: LISTS.map(([k]) => k).filter((k) => data.has(k)) }),
      });
      const body = await res.json();
      setStatus({ ok: res.ok, message: body.message });
    } catch {
      setStatus({ ok: false, message: "We could not reach the server. Please try again." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className={tone === "paper" ? "bg-paper py-14 md:py-20" : "bg-white py-14 md:py-20"}>
      <div className="wrap">
        <div className="grid gap-10 border-t-2 border-maroon pt-8 lg:grid-cols-2">
          <div>
            <Eyebrow>Newsletter</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">The Institute Monthly</h2>
            <p className="mt-4 max-w-md text-lg text-slate">
              Our research and events, once a month. Choose what else you want to hear about.
            </p>
          </div>
          <form onSubmit={submit} className="self-center">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input name="email" type="email" required autoComplete="email" placeholder="Your email address" aria-label="Email address" className="h-12 flex-1 bg-white px-4 text-base" />
              <Button type="submit" disabled={sending} className="h-12 px-7 text-base">{sending ? "Sending…" : "Subscribe"}</Button>
            </div>
            <fieldset className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <legend className="sr-only">What to send</legend>
              {LISTS.map(([key, label]) => (
                <Label key={key} className="flex cursor-pointer items-center gap-2 py-1">
                  <Checkbox name={key} defaultChecked={key === "monthly"} />
                  {label}
                </Label>
              ))}
            </fieldset>
            <p className="mt-4 text-sm text-slate">We use your email only to send what you chose. Unsubscribe from any email in one click.</p>
            <p role="status" className={status?.ok ? "mt-3 font-semibold text-maroon" : "mt-3 text-destructive"}>{status?.message}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
