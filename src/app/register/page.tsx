import { redirect } from "next/navigation";
import RegisterForm from "@/components/RegisterForm";
import { isClientPortalOpen } from "@/lib/client-portal";

export const dynamic = "force-dynamic";

export default function RegisterPage() {
  if (!isClientPortalOpen()) redirect("/contact");
  return <RegisterForm />;
}
