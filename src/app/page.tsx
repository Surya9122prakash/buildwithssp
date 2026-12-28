import { cookies } from "next/headers";
import Dashboard from "@/components/Dashboard";
import PublicLanding from "@/components/PublicLanding";
import { isClientPortalOpen } from "@/lib/client-portal";

export default async function HomePage() {
  const cookieStore = await cookies();
  if (!isClientPortalOpen()) return <PublicLanding />;
  return <Dashboard hasSession={cookieStore.has("session")} />;
}
