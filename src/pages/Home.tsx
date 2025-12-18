import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Home = () => {
    return <div className="container mx-auto p-4">
        <TaskForm />
        <TaskList />
    </div>
}

export default Home