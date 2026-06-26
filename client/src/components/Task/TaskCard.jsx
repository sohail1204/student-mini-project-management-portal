function TaskCard({ task, onDelete, onEdit, darkMode }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <div className="flex justify-between items-center">
        <h2
  className={`text-xl font-bold ${
    darkMode ? "text-black" : "text-black"
  }`}
>
  {task.title}
</h2>

        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
          {task.status}
        </span>
      </div>

      <p className="text-gray-700 mt-3">
  {task.description}
</p>

<div className="flex gap-3 mt-5">

  <button
    onClick={() => onEdit(task)}
    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-md transition duration-300"
  >
     Edit
  </button>

  <button
    onClick={() => onDelete(task._id)}
    className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg shadow-md transition duration-300"
  >
     Delete
  </button>

</div>

    </div>
  );
}

export default TaskCard;