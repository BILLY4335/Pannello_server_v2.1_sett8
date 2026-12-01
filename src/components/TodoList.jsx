import TodoItem from './TodoItem'

function TodoList({ tasks, onToggle, onElimina, onModifica }) {
  if (tasks.length === 0) {
    return <p className="empty-msg">Nessun task. Aggiungine uno qui sopra.</p>
  }

  return (
    <ul className="item-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onElimina={onElimina}
          onModifica={onModifica}
        />
      ))}
    </ul>
  )
}

export default TodoList
