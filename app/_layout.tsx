import { Slot, SplashScreen } from "expo-router";
import { StatusBar } from "react-native";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // const {loaded} = loadSomething()

  // Hide the splash screen after assets/fonts/images whatever they are are loaded
  // useEffect(() => {
  //   if (loaded) {
  //     SplashScreen.hideAsync();
  //   }
  // }, [loaded]);

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Slot />
    </>
  );
}
