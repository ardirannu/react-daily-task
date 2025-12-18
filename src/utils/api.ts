// Import tipe Task dari folder types
// Biasanya berisi interface seperti: id, title, completed
import type { Task } from "../types/Task"

// Base URL API (mock API dari JSONPlaceholder)
const BASE_URL = "https://jsonplaceholder.typicode.com"

/**
 * ===============================
 * FETCH TASKS (GET)
 * ===============================
 * Mengambil daftar todo dari API
 * Return berupa Promise<Task[]>
 */
export const fetchTasks = async (): Promise<Task[]> => {
    try {
        // Panggil API /todos
        const response = await fetch(`${BASE_URL}/todos`)

        // Jika response gagal (status bukan 2xx)
        if (!response.ok) {
            // Coba ambil pesan error dari body response
            const errorData = await response.json()

            // Lempar error custom
            throw new Error(errorData.message || "Failed to fetch tasks")
        }

        // Jika sukses, return data JSON sebagai Task[]
        return response.json()
    } catch (error: any) {
        // Log error ke console untuk debugging
        console.error(error)

        // Lempar error agar bisa ditangkap di component React
        throw new Error(error.message || "Failed to fetch tasks")
    }
}

export const createTask = (
    title: string,
    duration: number = 2000
) => {
    // Return Promise agar bisa di-await di React
    return new Promise<Task>((resolve) => {
        // Simulasi delay seperti request ke server
        setTimeout(() => {
            resolve({
                id: Date.now(),     // ID unik berdasarkan timestamp
                title: title,       // Judul task
                completed: false    // Default belum selesai
            })
        }, duration)
    })
}
