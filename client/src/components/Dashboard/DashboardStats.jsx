function DashboardStats({ tasks }) {

  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: total,
      color: "bg-blue-500",
    },
    {
      title: "Pending",
      value: pending,
      color: "bg-yellow-500",
    },
    {
      title: "In Progress",
      value: progress,
      color: "bg-indigo-500",
    },
    {
      title: "Completed",
      value: completed,
      color: "bg-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-10">
      {stats.map((item) => (
        <div
          key={item.title}
          className={`${item.color} text-white rounded-xl p-6 shadow-lg`}
        >
          <h3 className="text-xl">{item.title}</h3>

          <p className="text-5xl font-bold mt-3">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;