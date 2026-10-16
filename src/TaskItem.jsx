function TaskItem({ task, index, toggleDone, deleteTask }) {
    return (
        <li>
            <span className={task.done ? 'task-text done' : 'task-text'}>
                {task.text}
            </span>
            <button className="done-btn" onClick={() => toggleDone(index)}>Done</button>
            <button className="delete-btn" onClick={() => deleteTask(index)}>Delete</button>
        </li>
    )
}
export default TaskItem