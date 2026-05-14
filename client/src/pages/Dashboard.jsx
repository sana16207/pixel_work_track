import { useEffect, useState } from "react";
import useAuthStore from "../store/authStore";
import useTaskStore from "../store/taskStore";

function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const createTask = useTaskStore((state) => state.createTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [title, setTitle] = useState("");

  useEffect(() => {
    if (user?.token) {
      fetchTasks();
    }
  }, [user]);

  const handleAddTask = async () => {
    try {
      if (!title.trim()) return;

      await createTask({
        title: title.trim(),
        priority: "Medium"
      });

      setTitle("");

    } catch (err) {
      alert("Task add failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-cyan-400 text-3xl font-bold mb-6">
        PIXELQUEST DASHBOARD
      </h1>

      <div className="border-4 border-pink-500 p-6 bg-gray-900 max-w-3xl">
        <h2 className="text-2xl mb-4">
          Welcome, {user?.name}
        </h2>

        <p>Hero: {user?.avatar}</p>
        <p>XP: {user?.xp}</p>
        <p>Level: {user?.level}</p>
        <p>Coins: {user?.coins}</p>

        <div className="mt-6 flex gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
            className="p-3 text-black flex-1"
          />

          <button
            onClick={handleAddTask}
            className="bg-cyan-500 px-6 text-black font-bold"
          >
            ADD
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="border p-4 flex justify-between items-center"
            >
              <p
                className={
                  task.completed
                    ? "line-through text-gray-500"
                    : ""
                }
              >
                {task.title}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleTask(task._id)}
                  className="bg-green-500 px-3 text-black"
                >
                  DONE
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 px-3"
                >
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={logout}
          className="mt-6 bg-pink-500 px-6 py-3 font-bold"
        >
          LOGOUT
        </button>
      </div>
    </div>
  );
}

export default Dashboard;