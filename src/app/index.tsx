import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';
import { router } from 'expo-router';

import { styles } from '../constants/formStyles';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        setError('');
        const normalizedEmail = email.trim();
        if (!normalizedEmail || !password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            login(normalizedEmail, password);
        } catch (loginError) {
            setError(
                loginError instanceof Error
                    ? loginError.message
                    : 'Unable to log in. Please try again.',
            );
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.screen}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.form}>
                    <Text style={styles.eyebrow}>AUTHDEMO</Text>
                    <Text style={styles.title}>Welcome back</Text>
                    <Text style={styles.subtitle}>Sign in to your account.</Text>

                    <View style={styles.fields}>
                        <View style={styles.field}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                accessibilityLabel="Email"
                                autoCapitalize="none"
                                keyboardType="email-address"
                                onChangeText={setEmail}
                                onSubmitEditing={handleLogin}
                                placeholder="you@example.com"
                                placeholderTextColor="#8A94A6"
                                returnKeyType="next"
                                style={styles.input}
                                value={email}
                            />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                accessibilityLabel="Password"
                                autoCapitalize="none"
                                onChangeText={setPassword}
                                onSubmitEditing={handleLogin}
                                placeholder="Enter your password"
                                placeholderTextColor="#8A94A6"
                                returnKeyType="done"
                                secureTextEntry
                                style={styles.input}
                                value={password}
                            />
                        </View>
                    </View>

                    {error ? (
                        <Text accessibilityRole="alert" style={styles.error}>
                            {error}
                        </Text>
                    ) : null}

                    <Pressable
                        accessibilityRole="button"
                        onPress={handleLogin}
                        style={({ pressed }) => [
                            styles.submitButton,
                            pressed && styles.submitButtonPressed,
                        ]}
                    >
                        <Text style={styles.submitButtonText}>Sign in</Text>
                    </Pressable>

                    <View style={styles.registerPrompt}>
                        <Text style={styles.promptText}>Don&apos;t have an account?</Text>
                        <Pressable
                            accessibilityRole="link"
                            onPress={() => router.push('./register')}
                            hitSlop={8}
                        >
                            <Text style={styles.registerLink}>Create one</Text>
                        </Pressable>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
