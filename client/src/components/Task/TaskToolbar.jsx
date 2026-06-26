function TaskToolbar() {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-between mb-8">

      <input
        type="text"
        placeholder="Search tasks..."
        className="border rounded-lg px-4 py-2 w-80 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-4">

        <select className="border rounded-lg px-4 py-2">
          <option>All Status</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <select className="border rounded-lg px-4 py-2">
          <option>Newest First</option>
          <option>Oldest First</option>
        </select>

      </div>

    </div>
  );
}

export default TaskToolbar;