import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoApp() {

    const [task, setTask] = useState("");

    const [todos, setTodos] = useState([]);

    const [editIndex, setEditIndex] = useState(null);

    // Add or Update Task

    const addTask = () => {

        if (task.trim() === "") return;

        // Update Existing Task

        if (editIndex !== null) {

            const updatedTodos = [...todos];

            updatedTodos[editIndex].text = task;

            setTodos(updatedTodos);

            setEditIndex(null);

        } else {

            // Add New Task

            const newTodo = {
                text: task,
                completed: false
            };

            setTodos([...todos, newTodo]);
        }

        setTask("");
    };

    // Delete Task

    const deleteTask = (index) => {

        const updatedTodos =
            todos.filter((_, i) => i !== index);

        setTodos(updatedTodos);
    };

    // Mark as Done

    const toggleTask = (index) => {

        const updatedTodos = [...todos];

        updatedTodos[index].completed =
            !updatedTodos[index].completed;

        setTodos(updatedTodos);
    };

    // Edit Task

    const editTask = (index) => {

        setTask(todos[index].text);

        setEditIndex(index);
    };

    return (

        <div className="container">

            <div className="todo-card">

                <h1>✨ React Todo App</h1>

                {/* Input Section */}

                <div className="input-box">

                    <input
                        type="text"
                        placeholder="Enter your task..."
                        value={task}
                        onChange={(e) =>
                            setTask(e.target.value)
                        }
                    />

                    <button onClick={addTask}>

                        {
                            editIndex !== null
                                ? "Update"
                                : "Add"
                        }

                    </button>

                </div>

                {/* Todo List */}

                {
                    todos.length === 0 ? (

                        <p className="empty">
                            No Tasks Added Yet 🚀
                        </p>

                    ) : (

                        todos.map((todo, index) => (

                            <TodoItem
                                key={index}
                                todo={todo}
                                index={index}
                                deleteTask={deleteTask}
                                toggleTask={toggleTask}
                                editTask={editTask}
                            />

                        ))
                    )
                }

            </div>

        </div>
    );
}


