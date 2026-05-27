export default function TodoItem({
    todo,
    index,
    deleteTask,
    toggleTask,
    editTask
}) {

    return (

        <div className="todo-item">

            <span
                className={
                    todo.completed
                        ? "completed"
                        : ""
                }
            >
                {todo.text}
            </span>

            <div className="buttons">

                {/* Done Button */}

                <button
                    className="done-btn"
                    onClick={() => toggleTask(index)}
                >
                    {
                        todo.completed
                            ? "Undo"
                            : "Done"
                    }
                </button>

                {/* Edit Button */}

                <button
                    className="edit-btn"
                    onClick={() => editTask(index)}
                >
                    Edit
                </button>

                {/* Delete Button */}

                <button
                    className="delete-btn"
                    onClick={() => deleteTask(index)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}