import { redirect } from "next/navigation";
import { munkamenetZar } from "@/lib/auth";

export async function POST() {
  await munkamenetZar();
  redirect("/");
}
