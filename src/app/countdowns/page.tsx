import type { Metadata } from "next";
import CountdownsDashboard from "@/components/countdown/CountdownsDashboard";

export const metadata: Metadata = {
  title: "Countdowns & Google Calendar Birthdays — WishCat",
  description:
    "Track upcoming birthdays with live countdowns, sync read/write reminders with Google Calendar, and receive today's celebration alerts.",
};

export default function CountdownsPage() {
  return <CountdownsDashboard />;
}
