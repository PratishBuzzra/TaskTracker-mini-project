import { useContext, useState, useEffect } from "react";
import { TaskContext } from "../context/taskContext";

const EditForm = ({ task, handleCloseEditModal }) => {
  const { updateTask } = useContext(TaskContext);

  const [formData, setFormData] = useState({
    title: "",
    dueDate: "",
    status: "Pending",
  });

 
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        dueDate: task.dueDate,
        status: task.status,
      })
    }
  }, [task])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.dueDate) {
      alert("Title and Due Date are required")
      return;
    }

    await updateTask(task.id, formData);
    handleCloseEditModal();
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg border max-w-3xl mx-auto relative">
      <button
        className="absolute right-4 top-2 text-xl font-bold"
        onClick={handleCloseEditModal}
      >
        X
      </button>

      <h3 className="text-2xl font-bold mb-4">Edit Task</h3>

      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="border p-2 rounded w-full"
          value={formData.title}
          onChange={handleChange}
        />

        <div>
          <label className="text-lg font-semibold">Due Date</label>
          <input
            type="date"
            name="dueDate"
            className="border p-2 rounded w-full"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="text-lg font-semibold">Status</label>
          <select
            name="status"
            className="border p-2 rounded w-full"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <button className="border py-3 bg-blue-600 text-white w-full">
          Update Task
        </button>
      </form>
    </div>
  );
};

export default EditForm;
