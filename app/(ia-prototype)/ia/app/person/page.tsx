import { redirect } from "next/navigation";

export default function PersonRootRedirect() {
  redirect("/ia/app/person/today");
}
