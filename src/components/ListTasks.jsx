import React, { useContext, useEffect, useState } from 'react'
import EditForm from './EditForm'
import { TaskContext } from '../context/taskContext'

const ListTasks = () => {
    const [isEditing, setIsEditing] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)
    
  const { fetchTasks, tasks, deleteTask, statusFilter, setStatusFilter, sortOrder, setSortOrder, filteredTasks } = useContext(TaskContext)
  
  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div className='max-w-6xl mx-auto pt-6 px-4'>
        <div className='flex justify-between flex-wrap mb-4'>
            <h3 className='text-lg font-semibold w-full sm:w-auto'>Task List:</h3>
            <div className='flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0'>
                <h3 className='text-lg font-semibold'>Filter</h3>
                <select 
                    value={statusFilter} 
                    onChange={(e) => setStatusFilter(e.target.value)} 
                    className="border p-2 rounded w-full sm:w-auto"
                >
                    <option value="All">All</option>
                    <option value="Pending">Pending</option>
                    <option value="Done">Done</option>
                </select>
                
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="border p-2 rounded w-full sm:w-auto"
                >
                    <option value="asc">Date ↑</option>
                    <option value="desc">Date ↓</option>
                </select>
            </div>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
            {filteredTasks.map((task) => (
               <div key={task.id} className='bg-white rounded-lg p-6 shadow flex flex-col space-y-2'>
    <div className='flex flex-col md:flex-row space-y-2 justify-between'>
        <h3 className='text-xl font-semibold'>{task.title}</h3>
        <p className='text-xl font-semibold'>Status: {task.status}</p>
    </div>
    <div className='flex flex-col md:flex-row space-y-2 justify-between'>
        <p className='text-xl font-semibold'>Due Date: {task.dueDate}</p>
        <div className='flex flex-col sm:flex-row gap-3'>
            <button 
                onClick={() => { 
                    setSelectedTask(task)
                    setIsEditing(true)
                }} 
                className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition'
            >
                Edit
            </button>
            <button 
                onClick={() => deleteTask(task.id)} 
                className='bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition'
            >
                Delete
            </button>
        </div>
    </div>
</div>

            ))}
        </div>

        {isEditing && selectedTask && (
            <div className='fixed inset-0 z-50 overflow-y-auto'>
                <div className='min-h-screen flex items-start md:items-center justify-center p-4'>
                    <div className="bg-white p-4 sm:p-6 rounded-xl w-full max-w-3xl relative">
                        <EditForm 
                            task={selectedTask}
                            handleCloseEditModal={() => setIsEditing(false)}
                        />
                    </div>
                </div>
            </div>
        )}
    </div>
  )
}

export default ListTasks
