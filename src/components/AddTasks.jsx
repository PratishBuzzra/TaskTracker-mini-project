import React, { useState } from 'react'
import AddForm from './AddForm'

const AddTasks = () => {
    const [showAddModel, setShowAddModel] = useState(false)
    const handleShowAddModel = ()=>{
        setShowAddModel(true)
    }
    const handleCloseAddModel = ()=>{
        setShowAddModel(false)
    }
  return (
    <div>
        <div>
            <p className='text-center text-lg font-semibold py-4'>Hi there... Click <button className='border py-1 bg-green-600 text-white w-15' onClick={handleShowAddModel}>New</button> to add task</p>
        </div>

        {showAddModel && (
            <div className='relative'>
                <AddForm handleCloseAddModel={handleCloseAddModel}/>
            </div>
           
        )}

      
    </div>
  )
}

export default AddTasks
