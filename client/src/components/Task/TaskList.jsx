import TaskCard from "./TaskCard";

function TaskList({ tasks, onDelete, onEdit, darkMode }) {
  return (
    <div className="mt-10">

      <h2 className="text-3xl font-bold mb-6">My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet. Add one!</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {tasks.map((task) => (
           <TaskCard
  key={task._id}
  task={task}
  onDelete={onDelete}
  onEdit={onEdit}
  darkMode={darkMode}
/>
          ))}
        </div>
      )}

    </div>
  );
}

export default TaskList;