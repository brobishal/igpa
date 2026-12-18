import { redirect } from "next/navigation";

// The team landing page was removed; its two sub-pages are reached from the Team menu.
export default function Team() {
  redirect("/team/board-of-directors");
}
