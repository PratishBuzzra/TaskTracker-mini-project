import { createContext, useState } from "react";

export const TaskContext = createContext()


const TaskProvider = ({children})=>{
  const BASE_URL = "http://localhost:5000/tasks";

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
   const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

    const fetchTasks = async ()=>{
        setLoading(true)
        try {
            const res = await fetch(BASE_URL);
           

            if(!res.ok){
                throw new Error("failed to fetch tasks");
            }
            const data = await res.json()
            setTasks(data)
            
        } catch (error) {
            setError(error.message)
            
        }finally{
            setLoading(false)
        }
    }

    const addTasks = async(task)=>{
    
            const res = await fetch(BASE_URL, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(task)
            })

            const newTask = await res.json();
            setTasks((prev) => [...prev, newTask])
        
    }

    const updateTask = async(id, updates)=>{
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(updates)
        })

        const updatedTask = await res.json();
        setTasks((prev)=> prev.map((task)=> task.id === id ? updatedTask : task))
    }

    const deleteTask = async(id)=>{
       await fetch(`${BASE_URL}/${id}`,{
            method: "DELETE",
           
        })
        
        setTasks((prev)=>prev.filter((task)=>task.id !== id))

    }

    const filteredTasks = tasks.filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    ).filter((task) =>
      statusFilter === "All" ? true : task.status === statusFilter
    ).sort((a, b) => {
      const dateA = new Date(a.dueDate)
      const dateB = new Date(b.dueDate)
      return sortOrder === "asc"
        ? dateA - dateB
        : dateB - dateA
    });



    return (
        <TaskContext.Provider value={{fetchTasks, tasks, loading, error, addTasks, updateTask, deleteTask, searchTerm, setSearchTerm, filteredTasks, statusFilter, setStatusFilter, sortOrder, setSortOrder}}>
            {children}
        </TaskContext.Provider>
    )
}

export default TaskProvider