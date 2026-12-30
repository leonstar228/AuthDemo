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
import { styles } from '../constants/formStyles';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen() {
    const { register } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = () => {
        setError('');
        if (!username.trim() || !email.trim() || !password || !confirmPassword) {
            setError('Please fill in all fields.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        try {
            register(username.trim(), email.trim(), password);
        } catch (registrationError) {
            setError(
                registrationError instanceof Error
                    ? registrationError.message
                    : 'Unable to create your account. Please try again.',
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
                    <Text style={styles.eyebrow}>GET STARTED</Text>
                    <Text style={styles.title}>Create your account</Text>
                    <Text style={styles.subtitle}>Sign up to continue.</Text>

                    <View style={styles.fields}>
                        <View style={styles.field}>
                            <Text style={styles.label}>Username</Text>
                            <TextInput
                                accessibilityLabel="Username"
                                autoCapitalize="words"
                                onChangeText={setUsername}
                                placeholder="Your name"
                                placeholderTextColor="#8A94A6"
                                style={styles.input}
                                value={username}
                            />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                accessibilityLabel="Email"
                                autoCapitalize="none"
                                keyboardType="email-address"
                                onChangeText={setEmail}
                                placeholder="you@example.com"
                                placeholderTextColor="#8A94A6"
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
                                placeholder="At least 6 characters"
                                placeholderTextColor="#8A94A6"
                                secureTextEntry
                                style={styles.input}
                                value={password}
                            />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Confirm password</Text>
                            <TextInput
                                accessibilityLabel="Confirm password"
                                autoCapitalize="none"
                                onChangeText={setConfirmPassword}
                                onSubmitEditing={handleRegister}
                                placeholder="Enter your password again"
                                placeholderTextColor="#8A94A6"
                                returnKeyType="done"
                                secureTextEntry
                                style={styles.input}
                                value={confirmPassword}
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
                        onPress={handleRegister}
                        style={({ pressed }) => [
                            styles.submitButton,
                            pressed && styles.submitButtonPressed,
                        ]}
                    >
                        <Text style={styles.submitButtonText}>Create account</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
