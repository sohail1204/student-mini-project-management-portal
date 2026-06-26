function Navbar({ onAddTask, darkMode, setDarkMode }) {
  return (
    <nav
      className={
        darkMode
          ? "bg-gray-800 text-white shadow-lg"
          : "bg-blue-700 text-white shadow-lg"
      }
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        <h1 className="text-3xl font-bold">
          Student Mini Project Management Portal
        </h1>

        <div className="flex items-center gap-4">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

          <button
            onClick={onAddTask}
            className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            + Add Task
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              window.location.reload();
            }}
            className="bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;