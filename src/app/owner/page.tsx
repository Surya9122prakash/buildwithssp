import type { Metadata } from "next";
import { cookies } from "next/headers";
import Dashboard from "@/components/Dashboard";

export const metadata: Metadata = { title: "Owner | BuildWithSSP", robots: { index: false, follow: false } };

/** The owner's way in while the client portal is closed. No page links here. */
export default async function OwnerPage() {
  const cookieStore = await cookies();
  return <Dashboard hasSession={cookieStore.has("session")} ownerOnly />;
}
