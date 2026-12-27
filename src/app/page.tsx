import { cookies } from "next/headers";
import Dashboard from "@/components/Dashboard";

export default async function HomePage() {
  const cookieStore = await cookies();
  return <Dashboard hasSession={cookieStore.has("session")} />;
}
