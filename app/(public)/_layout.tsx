import { authClient } from "@/lib/auth";
import { Redirect, Stack } from "expo-router";

export default function PublicLayout() {
  const { data: session } = authClient.useSession();

  // If user is logged in, redirect to (auth)/index
  if (session) {
    return <Redirect href="/" />;
  }

  return <Stack />;
}
