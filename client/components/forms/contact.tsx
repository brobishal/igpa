"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/content/site";

const SUBJECTS = ["Research or advisory work", "Partnership", "Media", "Events", "Jobs and internships", "Other"];

/** Opens the visitor's email app with the message filled in; nothing is stored on the site. */
export function ContactForm() {
  const [opened, setOpened] = useState(false);
  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("organisation")}\n${d.get("email")}`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
        setOpened(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Label className="grid gap-2">Name<Input name="name" required autoComplete="name" className="h-12 bg-white" /></Label>
        <Label className="grid gap-2">Email<Input name="email" type="email" required autoComplete="email" className="h-12 bg-white" /></Label>
      </div>
      <Label className="grid gap-2"><span>Organisation <span className="font-normal text-slate">(optional)</span></span><Input name="organisation" autoComplete="organization" className="h-12 bg-white" /></Label>
      <Label className="grid gap-2">
        Subject
        <select name="subject" className="h-12 rounded-lg border border-input bg-white px-3 text-base font-normal">
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Label>
      <Label className="grid gap-2">Message<Textarea name="message" required rows={6} className="min-h-40 bg-white" /></Label>
      <Button type="submit" className="h-12 text-base sm:justify-self-start sm:px-10">Write the email</Button>
      <p role="status" className="text-sm text-slate">
        {opened ? "Your email app should now be open with the message ready to send." : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
