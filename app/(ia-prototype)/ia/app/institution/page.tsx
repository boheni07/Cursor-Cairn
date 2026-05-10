import { redirect } from "next/navigation";

export default function InstitutionRootRedirect() {
  redirect("/ia/app/institution/programs");
}
