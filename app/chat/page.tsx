import { redirect } from "next/navigation";
import { MessengerLayout } from "@/components/MessengerLayout";
import { getSessionUsername } from "@/lib/session";

export default async function ChatPage() {
  const username = await getSessionUsername();

  if (!username) {
    redirect("/");
  }

  return <MessengerLayout username={username} />;
}
