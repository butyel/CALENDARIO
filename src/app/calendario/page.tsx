import { redirect } from "next/navigation";

export default function CalendarioIndex() {
  redirect(`/calendario/${new Date().getFullYear()}`);
}