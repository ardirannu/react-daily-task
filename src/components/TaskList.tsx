import { useTaskContext } from "../context/TaskContext"
import TaskItem from "./TaskItem"

const TaskList = () => {
    const { optimisticTasks, deleteTask, updateTask } = useTaskContext()
    return (
        <div>
            {optimisticTasks.map(task => <TaskItem key={task.id}
                {...task}
                onDelete={() => deleteTask(task.id)}
                onEdit={() => updateTask(task.id, { completed: !task.completed })} />)
            }
        </div>
    )
}

export default TaskList