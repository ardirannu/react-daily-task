import { useActionState } from 'react'
import { useTaskContext } from '../context/TaskContext'

const TaskForm = () => {
    // Ambil fungsi addTask dari TaskContext
    // Context ini bertugas mengelola state task secara global
    const { addTask } = useTaskContext()

    /**
     * Action function untuk <form action={...}>
     * React 19 akan otomatis:
     * - Meng-handle submit
     * - Mengirim FormData
     * - Mengelola pending state
     *
     * @param prevState state sebelumnya dari useActionState
     * @param formData data dari form (name="title")
     */
    const createTodo = async (prevState: any, formData: FormData) => {
        // Ambil value input dengan name="title"
        const title = formData.get("title") as string

        // Validasi: task tidak boleh kosong / spasi saja
        if (!title || !title.trim()) {
            return {
                error: "Task tidak boleh kosong",
                success: false
            }
        }

        // Panggil context untuk menambahkan task
        // Biasanya di dalamnya ada optimistic update / API call
        await addTask(title)

        // Return state baru untuk useActionState
        return {
            error: "",
            success: true
        }
    }

    /**
     * useActionState (React 19)
     *
     * message   → state hasil return dari createTodo
     * formAction → function yang dipasang ke <form action={...}>
     * isPending → true saat proses async berjalan
     */
    const [message, formAction, isPending] = useActionState(createTodo, {
        error: "",
        success: false
    })

    return (
        // Form tidak perlu onSubmit manual
        // React 19 akan otomatis memanggil createTodo
        <form action={formAction} className="mb-4 flex flex-col">

            {/* Input task */}
            <input
                type="text"
                name="title"
                placeholder="New Task"
                className="border rounded w-full px-2 py-1"
            />

            {/* Tampilkan error jika ada */}
            {message.error && (
                <span className="text-red-500 text-sm">
                    {message.error}
                </span>
            )}

            {/* Tombol submit */}
            <button
                type="submit"
                disabled={isPending}
                className={`bg-blue-500 text-white px-4 py-2 rounded mt-2
                    ${isPending ? "opacity-50 cursor-not-allowed" : ""}
                `}
            >
                {/* Label berubah saat pending */}
                {isPending ? "Adding ..." : "Add Task"}
            </button>
        </form>
    )
}

export default TaskForm
