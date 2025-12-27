import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="form-builder" options={{ title: 'Form Builder' }} />
        <Stack.Screen name="new-form" options={{ title: 'New Form', presentation: 'modal' }} />
        <Stack.Screen name="form-data-list" options={{ title: 'Form Data' }} />
        <Stack.Screen name="new-form-entry" options={{ title: 'New Entry', presentation: 'modal' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
