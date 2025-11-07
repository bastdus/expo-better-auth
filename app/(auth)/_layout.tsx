import { authClient } from "@/lib/auth";
import { Redirect, Tabs } from "expo-router";

export default function AuthLayout() {
  const { data: session } = authClient.useSession();

  if (!session) {
    return <Redirect href="/sign-in" />;
  }

  return <Tabs />;
}
