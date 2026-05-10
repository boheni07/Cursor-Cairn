import { redirect } from "next/navigation";

export default function GuardianRootRedirect() {
  redirect("/ia/app/guardian/home");
}
