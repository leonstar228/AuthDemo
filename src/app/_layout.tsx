import { Stack } from 'expo-router';

import { AuthProvider, useAuth } from '../context/AuthContext';
import { TaskProvider } from '../context/TaskContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <TaskProvider>
        <RootNavigator />
      </TaskProvider>
    </AuthProvider>
  );
}

function RootNavigator() {
  const { currentUser } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!currentUser}>
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
      </Stack.Protected>
      <Stack.Protected guard={!!currentUser}>
        <Stack.Screen name="profile" />
        <Stack.Screen name="task-list" />
      </Stack.Protected>
    </Stack>
  );
}
