// app/(auth)/_layout.tsx

import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/(root)/(tabs)" />;
  }

  return <Slot screenOptions={{ headerShown: false }} />;
}
