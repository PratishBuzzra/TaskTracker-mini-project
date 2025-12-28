import React, { useContext, useState } from 'react'
import { TaskContext } from '../context/taskContext'

const AddForm = ({handleCloseAddModel}) => {
    const {addTasks} = useContext(TaskContext)
    const [formData, setFormData] = useState({
        title: "",
        dueDate: "",
        status: "Pending"
    })

   const handleChange = (e)=>{
    const {name, value} = e.target
    setFormData((prev)=>({
        ...prev,
        [name]: value
    }))

   }


    const handleSubmit = async(e)=>{
        e.preventDefault()
         if(!formData.title || !formData.dueDate){
        alert("data are required")
        return
    }
    await addTasks(formData)
    handleCloseAddModel()



    }

  return (
    <div className='bg-gray-100 p-4 rounded-lg border max-w-3xl mx-auto relative'>
          <button  className="absolute right-4 top-2 text-xl font-bold" onClick={handleCloseAddModel}>X</button>
        
        <h3 className='text-2xl font-bold mb-4'>Add Task</h3>
        <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
        
            <input type="text" name='title' value={formData.title} placeholder='title' className='border p-2 rounded w-full' onChange={handleChange}/>

                <div>
                <label className='text-lg font-semibold'>Due Date</label>
                <input type="date" name='dueDate' value={formData.dueDate} className='border p-2 rounded w-full' onChange={handleChange} />

                </div>
      

            <div>
                <label className='text-lg font-semibold'>Status</label>
                <select name="status" value={formData.status} className='border p-2 rounded w-full' onChange={handleChange}>
                    <option value="Pending">Pending</option>
                    <option value="Done">Done</option>
                </select>
            </div>
        <button className='border py-3 bg-green-600 text-white w-full'>Add Task</button>
        </form>
      
        </div>
   
  )
}

export default AddForm
