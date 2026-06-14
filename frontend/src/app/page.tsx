
"use client";

import { useEffect, useState } from "react";

import API from "@/services/api";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

import { Task } from "@/types/task";

export default function Home() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTasks, setShowTasks] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);


  const fetchTasks = async () => {

    try {

      const res = await API.get("/gettasks");

      setTasks(res.data.tasks);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    if (showTasks) {
      fetchTasks();
    }

  }, [showTasks]);

  return (
    <main className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
        

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
           TASK APP
        </h1>

        

        <div className="mb-6">
          <TaskForm fetchTasks={fetchTasks}
            editingTask={editingTask}
            setEditingTask={setEditingTask}
          />
        </div>

        

        <div className="flex justify-center mb-6">

          <button
            onClick={() => setShowTasks(!showTasks)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            {showTasks ? "Hide Tasks" : "Show Tasks"}
          </button>

        </div>

        {selectedTask && (
          <div className="mt-6 bg-white border rounded-xl p-5 shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 wrap-break-word overflow-hidden">
              {selectedTask.title}
            </h2>

            <p className="mt-2 text-gray-600 wrap-break-word overflow-hidden">
              {selectedTask.description}
            </p>

            <p className="mt-3 text-sm text-gray-500">
              Status: {selectedTask.completed ? "Completed" : "Pending"}
            </p>

            <button
              onClick={() => setSelectedTask(null)}
              className="mt-4 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        )}




        {showTasks && (
          <TaskList
            tasks={tasks}
            fetchTasks={fetchTasks}
            setEditingTask={setEditingTask}
            setSelectedTask={setSelectedTask}
          />
        )}

        

      </div>

    </main>
  );
}

