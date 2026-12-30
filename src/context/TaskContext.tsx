import { createContext, ReactNode, useContext, useRef, useState } from 'react';

import { useAuth } from './AuthContext';

type Task = {
    id: number;
    title: string;
    completed: boolean;
};

type TaskContextType = {
    tasks: Task[];
    addTask: (title: string) => void;
    toggleTask: (id: number) => void;
    removeTask: (id: number) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const { currentUser } = useAuth();
    const [lists, setLists] = useState<Record<string, Task[]>>({});
    const nextId = useRef(1);
    const userId = currentUser?.id;

    function updateTasks(update: (tasks: Task[]) => Task[]) {
        if (!userId) return;
        setLists(previous => ({
            ...previous,
            [userId]: update(previous[userId] ?? []),
        }));
    }

    function addTask(title: string) {
        if (!title.trim()) return;
        const task = { id: nextId.current++, title: title.trim(), completed: false };
        updateTasks(tasks => [task, ...tasks]);
    }

    function toggleTask(id: number) {
        updateTasks(tasks => tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    }

    function removeTask(id: number) {
        updateTasks(tasks => tasks.filter(task => task.id !== id));
    }

    const tasks = userId ? lists[userId] ?? [] : [];
    return (
        <TaskContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (!context) throw new Error('useTasks must be used within a TaskProvider');
    return context;
}
