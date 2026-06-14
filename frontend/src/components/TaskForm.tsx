"use client";

import { useState, useEffect } from "react";
import API from "@/services/api";
import { Task } from "@/types/task";


interface Props {
  fetchTasks: () => void;
  editingTask: Task | null;
  setEditingTask: React.Dispatch<React.SetStateAction<Task | null>>;
}

const TaskForm = ({ fetchTasks, editingTask, setEditingTask }: Props) => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);


  useEffect(() => {

  if (editingTask) {
    setTitle(editingTask.title);
    setDescription(editingTask.description);
    setCompleted(editingTask.completed);
  }

}, [editingTask]);

  const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {

  e.preventDefault();

  try {

    if (editingTask) {

      await API.put(
        `/updatetask/${editingTask._id}`,
        {
          title,
          description,
           completed,
        }
      );

      setEditingTask(null);

    } else {

      await API.post("/create", {
        title,
        description,
        completed: false
      });
    }

    setTitle("");
    setDescription("");

    fetchTasks();

  } catch (error) {
    console.log(error);
  }
};

  return (
    <form
  onSubmit={handleSubmit}
  className="flex flex-col gap-4"
>

  <input
    type="text"
    placeholder="Enter title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
  />

  <textarea
    placeholder="Enter description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
  />

{editingTask && (
  <div className="flex items-center gap-2">
    <input
      type="checkbox"
      checked={completed}
      onChange={(e) => setCompleted(e.target.checked)}
    />
    <span>Completed</span>
  </div>
)}



  <button
    type="submit"
    className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
  >
    {editingTask ? "Update Task" : "Add Task"}
  </button>

</form>
  );
};

export default TaskForm;

