import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '../constants/formStyles';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
    const { currentUser, logout } = useAuth();

    if (!currentUser) return null;

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.form}>
                    <Text style={styles.eyebrow}>AUTHDEMO</Text>
                    <Text style={styles.title}>Welcome, {currentUser.name}</Text>
                    <Text style={styles.subtitle}>{currentUser.email}</Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => router.push('/task-list')}
                        style={({ pressed }) => [
                            styles.submitButton,
                            pressed && styles.submitButtonPressed,
                        ]}
                    >
                        <Text style={styles.submitButtonText}>My tasks</Text>
                    </Pressable>
                    <Pressable accessibilityRole="button" onPress={logout} hitSlop={8} style={styles.registerPrompt}>
                        <Text style={styles.registerLink}>Logout</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
