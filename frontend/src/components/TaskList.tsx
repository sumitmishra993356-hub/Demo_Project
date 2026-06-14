"use client";

import API from "@/services/api";
import { Task } from "@/types/task";


interface Props {
  tasks: Task[];
  fetchTasks: () => void;
  setEditingTask: React.Dispatch<React.SetStateAction<Task | null>>;
  setSelectedTask: React.Dispatch<React.SetStateAction<Task | null>>;
}

const TaskList = ({ tasks, fetchTasks, setEditingTask, setSelectedTask }: Props) => {


  const deleteTask = async (id: string) => {

    try {

      await API.delete(`/deletetask/${id}`);

      fetchTasks();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-4">

      {tasks.map((task) => (

        <div
          key={task._id}
          onClick={() => setSelectedTask(task)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm"
        >

          <h3 className="text-xl font-semibold text-gray-800 wrap-break-word overflow-hidden">
            {task.title}
          </h3>

          <p className="text-gray-600 mt-2 wrap-break-word overflow-hidden">
            {task.description}
          </p>

          <div className="mt-4 flex gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(task._id);
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingTask(task);
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Edit
            </button>
          </div>

        </div>
      ))}


    </div>
  );
};

export default TaskList;

