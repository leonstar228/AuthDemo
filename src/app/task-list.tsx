import { router } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '../constants/formStyles';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';

export default function TaskListScreen() {
    const { logout } = useAuth();
    const { tasks, addTask, toggleTask, removeTask } = useTasks();
    const [title, setTitle] = useState('');
    const completed = tasks.filter(task => task.completed).length;

    function handleAdd() {
        addTask(title);
        setTitle('');
    }

    return (
        <SafeAreaView style={styles.screen}>
            <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    <View style={styles.form}>
                        <View style={local.navigation}>
                            <Pressable accessibilityRole="link" onPress={() => router.dismissTo('/profile')} hitSlop={8}>
                                <Text style={styles.registerLink}>‹ Profile</Text>
                            </Pressable>
                            <Pressable accessibilityRole="button" onPress={logout} hitSlop={8}>
                                <Text style={styles.registerLink}>Logout</Text>
                            </Pressable>
                        </View>
                        <Text style={styles.title}>My tasks</Text>
                        <Text style={styles.subtitle}>
                            {tasks.length ? `${completed} of ${tasks.length} completed` : 'Add your first task below.'}
                        </Text>
                        <View style={local.composer}>
                            <TextInput
                                accessibilityLabel="New task"
                                style={[styles.input, local.grow]}
                                placeholder="New task"
                                placeholderTextColor="#8A94A6"
                                value={title}
                                onChangeText={setTitle}
                                onSubmitEditing={handleAdd}
                                returnKeyType="done"
                            />
                            <Pressable
                                accessibilityRole="button"
                                disabled={!title.trim()}
                                onPress={handleAdd}
                                style={({ pressed }) => [
                                    styles.submitButton, local.add,
                                    !title.trim() && local.disabled,
                                    pressed && styles.submitButtonPressed,
                                ]}
                            >
                                <Text style={styles.submitButtonText}>Add</Text>
                            </Pressable>
                        </View>
                        {tasks.map(task => (
                            <View key={task.id} style={local.row}>
                                <Pressable
                                    accessibilityRole="checkbox"
                                    accessibilityLabel={task.title}
                                    accessibilityState={{ checked: task.completed }}
                                    onPress={() => toggleTask(task.id)}
                                    style={local.task}
                                >
                                    <View style={[local.checkbox, task.completed && local.checked]}>
                                        {task.completed && <Text style={local.tick}>✓</Text>}
                                    </View>
                                    <Text style={[local.taskTitle, task.completed && local.done]}>{task.title}</Text>
                                </Pressable>
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={`Delete ${task.title}`}
                                    onPress={() => removeTask(task.id)}
                                    style={local.remove}
                                >
                                    <Text style={local.cross}>×</Text>
                                </Pressable>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const local = StyleSheet.create({
    navigation: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
    composer: { flexDirection: 'row', gap: 10, marginTop: 22, marginBottom: 12 },
    grow: { flex: 1, minWidth: 0 },
    add: { marginTop: 0, minHeight: 50, paddingHorizontal: 18 },
    disabled: { opacity: 0.5 },
    row: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderColor: '#E5EAF2' },
    task: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 10 },
    checkbox: {
        width: 22, height: 22, borderWidth: 1.5, borderColor: '#8A94A6', borderRadius: 6,
        alignItems: 'center', justifyContent: 'center',
    },
    checked: { borderColor: '#356AE6', backgroundColor: '#356AE6' },
    tick: { color: '#FFFFFF', fontWeight: '700' },
    taskTitle: { flex: 1, color: '#172033', fontSize: 16 },
    done: { textDecorationLine: 'line-through', color: '#65718A' },
    remove: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    cross: { fontSize: 24, color: '#65718A' },
});
