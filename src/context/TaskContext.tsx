import { createContext, useState, useOptimistic, use } from "react";
import type { Task } from "../types/Task";

import { createTask, fetchTasks } from "../utils/api";
// createTask : API untuk POST task baru
// fetchTasks : API untuk GET semua task

// =============================
// TYPE CONTEXT
// =============================
interface TaskContextType {
    optimisticTasks: Task[];                 // state task versi optimistic
    addTask: (taskTitle: string) => void;     // tambah task
    updateTask: (id: number, updateTask: Partial<Task>) => void; // update task
    deleteTask: (id: number) => void;         // hapus task
}

// Context dibuat dengan default undefined
// supaya bisa validasi kalau dipakai di luar Provider
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// =============================
// DATA FETCHING (REACT 19)
// =============================
// Promise dieksekusi di luar component
// sehingga bisa dipakai oleh hook `use()`
const TaskPromise = fetchTasks();

// =============================
// PROPS PROVIDER
// =============================
type TaskProviderProps = {
    children: React.ReactNode; // komponen anak
};

// =============================
// PROVIDER
// =============================
export const TaskProvider = ({ children }: TaskProviderProps) => {

    // use() akan suspend rendering sampai Promise resolve
    // Biasanya dipakai bersama <Suspense />
    const tasksData = use(TaskPromise);

    // State utama (real data dari server)
    const [tasks, setTasks] = useState<Task[]>(tasksData.slice(0, 5));
    // slice(0,5) hanya ambil 5 task pertama

    // State optimistic (langsung update UI sebelum server respon)
    const [optimisticTasks, setOptimisticTasks] = useOptimistic(tasks);

    // =============================
    // ADD TASK (OPTIMISTIC UI)
    // =============================
    const addTask = async (taskTitle: string) => {
        // Task palsu sementara (optimistic)
        const newOptimisticTask: Task = {
            id: Date.now(),           // ID sementara
            title: `${taskTitle} optimistic`,
            completed: false,
        };

        // UI langsung update
        setOptimisticTasks((prev) => [...prev, newOptimisticTask]);

        // Request ke server
        const newTask = await createTask(taskTitle);

        // Setelah sukses, update state asli
        setTasks((prev) => [...prev, newTask]);
    };

    // =============================
    // UPDATE TASK
    // =============================
    const updateTask = (id: number, updatedTask: Partial<Task>) =>
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, ...updatedTask } : task
            )
        );

    // =============================
    // DELETE TASK
    // =============================
    const deleteTask = (id: number) =>
        setTasks((prev) => prev.filter((task) => task.id !== id));

    // =============================
    // PROVIDER CONTEXT
    // =============================
    return (
        <TaskContext.Provider
            value={{ optimisticTasks, addTask, updateTask, deleteTask }}
        >
            {children}
        </TaskContext.Provider>
    );
};

// Custom hook ini dibuat untuk:
// Membungkus use(TaskContext)
// Menyederhanakan pemakaian context
// Memberi error yang jelas jika Context dipakai di luar Provider

// custom hooks untuk context 
export const useTaskContext = () => {
    const context = use(TaskContext)
    if (!context) {
        throw new Error("useTaskContext must be used within Task Provider")
    }
    return context
}
